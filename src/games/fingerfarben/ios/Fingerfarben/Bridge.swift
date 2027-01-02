import StoreKit
import UIKit
import WebKit

/// Nimmt Wünsche aus dem Malspiel entgegen: speichern, teilen, kaufen. Gegenstück: client/native.ts
@MainActor
final class Bridge: NSObject, WKScriptMessageHandlerWithReply, WKNavigationDelegate {
    #if SHOP && !PROBE
    private let store = Store()
    private var owned: [String] { store.ownedList }
    #else
    private let owned: [String] = []
    #endif
    private weak var view: WKWebView?

    private static let artFile: URL = {
        let folder = URL.applicationSupportDirectory
        try? FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
        return folder.appending(path: "bilder.json")
    }()

    func start(_ view: WKWebView) {
        self.view = view
        load()
        #if SHOP && !PROBE
        store.changed = { [weak self] in self?.tellOwned() }
        // Gleich beim Start und immer, wenn die App wieder nach vorn kommt: Dazwischen kann das Abo geendet haben
        Task { [store] in
            await store.refresh()
            for await _ in NotificationCenter.default.notifications(named: UIApplication.didBecomeActiveNotification).map({ _ in true }) { await store.refresh() }
        }
        #endif
    }

    private func load() {
        guard let view else { return }
        let art = (try? String(contentsOf: Self.artFile, encoding: .utf8)) ?? ""
        let scripts = view.configuration.userContentController
        scripts.removeAllUserScripts()
        scripts.addUserScript(WKUserScript(source: "window.ffSaved = \(Self.json(art)); window.ffOwned = \(Self.json(owned));",
                                           injectionTime: .atDocumentStart, forMainFrameOnly: true))
        #if PROBE
        // Testfassung: Das Abo spielt diese Datei vor, Apple wird nie gefragt
        if Probe.allowed { scripts.addUserScript(WKUserScript(source: Probe.script, injectionTime: .atDocumentStart, forMainFrameOnly: true)) }
        #endif
        view.load(URLRequest(url: BundleFiles.start))
    }

    #if SHOP && !PROBE
    private func tellOwned() {
        view?.evaluateJavaScript("window.ffOwnedChanged && window.ffOwnedChanged(\(Self.json(owned)))", completionHandler: nil)
    }
    #endif

    private static func json<T: Encodable>(_ value: T) -> String {
        guard let data = try? JSONEncoder().encode(value) else { return "null" }
        return String(decoding: data, as: UTF8.self)
    }

    // MARK: Nachrichten

    func userContentController(_ controller: WKUserContentController, didReceive message: WKScriptMessage) async -> (Any?, String?) {
        guard let body = message.body as? [String: Any], let what = body["do"] as? String else { return (nil, "Unbekannte Nachricht") }
        switch what {
        case "shown":
            NotificationCenter.default.post(name: .pageShown, object: nil)
            return (true, nil)
        case "hurry":
            NotificationCenter.default.post(name: .pageTouched, object: nil)
            return (true, nil)
        case "save":
            guard let text = body["text"] as? String else { return (false, nil) }
            do { try text.write(to: Self.artFile, atomically: true, encoding: .utf8) } catch { return (false, nil) }
            return (true, nil)
        #if SHOP
        case "terms":
            // Apples Standardvertrag für Apps. Die Seite erreicht das nur hinter der Rechenaufgabe.
            return (await UIApplication.shared.open(URL(string: "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/")!), nil)
        #endif
        #if SHOP && !PROBE
        case "offers":
            return (await store.offers(), nil)
        case "buy":
            guard let id = body["id"] as? String, let scene = view?.window?.windowScene else { return ("failed", nil) }
            return (await store.buy(id, in: scene), nil)
        case "restore":
            return (await store.restore(), nil)
        case "manage":
            guard let scene = view?.window?.windowScene else { return (false, nil) }
            return (await store.manage(in: scene), nil)
        #endif
        case "share":
            guard let name = body["name"] as? String, let text = body["data"] as? String, let data = Data(base64Encoded: text) else { return (false, nil) }
            return (share(data, name: name, rate: body["rate"] as? Bool ?? false), nil)
        default:
            return (nil, "Unbekannte Nachricht")
        }
    }

    private func share(_ data: Data, name: String, rate: Bool) -> Bool {
        guard let view, let root = view.window?.rootViewController else { return false }
        let file = FileManager.default.temporaryDirectory.appending(path: (name as NSString).lastPathComponent)
        do { try data.write(to: file, options: .atomic) } catch { return false }
        let sheet = UIActivityViewController(activityItems: [file], applicationActivities: nil)
        sheet.completionWithItemsHandler = { [weak self] _, done, _, _ in
            try? FileManager.default.removeItem(at: file)
            if done && rate { Task { await self?.askForRating() } }
        }
        // Auf dem iPad braucht das Menü einen Ankerpunkt
        sheet.popoverPresentationController?.sourceView = view
        sheet.popoverPresentationController?.sourceRect = CGRect(x: view.bounds.midX, y: view.bounds.midY, width: 1, height: 1)
        sheet.popoverPresentationController?.permittedArrowDirections = []
        root.present(sheet, animated: true)
        return true
    }

    /// Apples eigene Frage nach einer Bewertung. Sie kommt nur hier: Gerade hat ein Erwachsener hinter der Rechenaufgabe ein Bild oder Video geteilt.
    /// Je Fassung höchstens einmal. Ob sie wirklich erscheint, entscheidet das iPad, höchstens dreimal im Jahr. Alle werden gefragt, niemand wird vorsortiert.
    private func askForRating() async {
        let key = "ratingAskedFor", version = Bundle.main.infoDictionary?["CFBundleShortVersionString"] as? String ?? ""
        guard UserDefaults.standard.string(forKey: key) != version else { return }
        // Erst muss das Teilen-Menü ganz weg sein
        try? await Task.sleep(for: .seconds(1))
        guard let scene = view?.window?.windowScene, scene.activationState == .foregroundActive else { return }
        UserDefaults.standard.set(version, forKey: key)
        AppStore.requestReview(in: scene)
    }

    // MARK: Seite

    #if SHOP && !PROBE
    /// Hat sich beim Laden etwas geändert, erfährt es die Seite jetzt. Bleibt alles gleich, tut sie nichts.
    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) { tellOwned() }
    #endif

    /// Nur die eigenen Dateien, nie eine fremde Seite
    func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction) async -> WKNavigationActionPolicy {
        action.request.url?.scheme == BundleFiles.scheme ? .allow : .cancel
    }

    /// iOS hat die Seite wegen Speichermangel beendet: mit dem letzten Stand neu öffnen
    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) { load() }
}
