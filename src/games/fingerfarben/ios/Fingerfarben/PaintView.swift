import SwiftUI
import WebKit

/// Zeigt das Malspiel aus dem Ordner "web". Alles liegt in der App, nichts wird aus dem Netz geladen.
struct PaintView: UIViewRepresentable {
    /// Entsteht schon beim Start der App, noch vor dem Fenster: So lädt die Seite, während iOS die Oberfläche aufbaut
    private static let bridge = Bridge()
    private static let view = make(bridge)
    static func warmUp() { _ = view }

    func makeUIView(context: Context) -> WKWebView { Self.view }

    private static func make(_ bridge: Bridge) -> WKWebView {
        let config = WKWebViewConfiguration()
        config.setURLSchemeHandler(BundleFiles(), forURLScheme: BundleFiles.scheme)
        config.mediaTypesRequiringUserActionForPlayback = []
        config.userContentController.addScriptMessageHandler(bridge, contentWorld: .page, name: "fingerfarben")
        let view = TouchView(frame: UIScreen.main.bounds, configuration: config)
        view.isOpaque = false
        view.backgroundColor = .clear
        view.scrollView.isScrollEnabled = false
        view.scrollView.bounces = false
        view.scrollView.contentInsetAdjustmentBehavior = .never
        view.allowsLinkPreview = false
        view.navigationDelegate = bridge
        #if DEBUG
        view.isInspectable = true
        #endif
        bridge.start(view)
        return view
    }

    func updateUIView(_ view: WKWebView, context: Context) {}
}

/// iPadOS hält Berührungen für Gesten kurz zurück und stürzt dabei manchmal ab: `_delayTouchesForEvent` fügt nil in eine Liste ein
/// (gesehen auf 27.4 Beta, auch seit iOS 18 gemeldet). Das Malen braucht das Zurückhalten nicht, also bei jeder neuen Berührung abschalten.
/// Erst hier, denn WebKit und das Fenster legen ihre Gesten auch später noch an.
private final class TouchView: WKWebView {
    override func hitTest(_ point: CGPoint, with event: UIEvent?) -> UIView? {
        let hit = super.hitTest(point, with: event)
        var next = hit
        while let view = next {
            for gesture in view.gestureRecognizers ?? [] {
                if gesture.delaysTouchesBegan { gesture.delaysTouchesBegan = false }
                if gesture.delaysTouchesEnded { gesture.delaysTouchesEnded = false }
            }
            next = view.superview
        }
        return hit
    }
}

/// Liefert die Dateien aus dem App-Paket unter einer eigenen Adresse
final class BundleFiles: NSObject, WKURLSchemeHandler {
    static let scheme = "fingerfarben"
    static let start = URL(string: "fingerfarben://app/index.html")!
    private static let types = ["html": "text/html", "js": "text/javascript", "css": "text/css"]

    func webView(_ webView: WKWebView, start task: any WKURLSchemeTask) {
        guard let url = task.request.url,
              let type = Self.types[url.pathExtension],
              let file = Bundle.main.url(forResource: url.lastPathComponent, withExtension: nil, subdirectory: "web")
                ?? Bundle.main.url(forResource: url.lastPathComponent, withExtension: nil),
              let data = try? Data(contentsOf: file),
              let response = HTTPURLResponse(url: url, statusCode: 200, httpVersion: "HTTP/1.1",
                                             headerFields: ["Content-Type": "\(type); charset=utf-8", "Content-Length": String(data.count)])
        else {
            task.didFailWithError(URLError(.fileDoesNotExist))
            return
        }
        task.didReceive(response)
        task.didReceive(data)
        task.didFinish()
    }

    func webView(_ webView: WKWebView, stop task: any WKURLSchemeTask) {}
}
