import StoreKitTest
import XCTest

/// Bedient die echte App im Simulator und hebt Bildschirmfotos auf. Das Spiel selbst prüft ../pruefung mit Playwright.
@MainActor
final class AppTests: XCTestCase {
    private let app = XCUIApplication()
    private var store: SKTestSession?

    override func setUp() async throws {
        continueAfterFailure = false
        store = try SKTestSession(configurationFileNamed: "Fingerfarben")
        store?.resetToDefaultState()
        store?.clearTransactions()
        store?.disableDialogs = true
        XCUIDevice.shared.orientation = .landscapeLeft
        start()
    }

    func testMalenBleibtNachNeustart() {
        clearSheet()
        photo("1-start")
        tool("Farbe 7").tap()
        // Zwei Finger zugleich, dann ein langer Strich
        web.pinch(withScale: 2, velocity: 1)
        at(0.35, 0.5).press(forDuration: 0.05, thenDragTo: at(0.65, 0.5))
        wait("Der blaue Strich fehlt") { self.share(self.blue) > 0.01 }
        photo("2-gemalt")

        // Beim Verlassen speichert die App
        XCUIDevice.shared.press(.home)
        XCTAssertTrue(app.wait(for: .runningBackground, timeout: 10) || app.state == .runningBackgroundSuspended)
        Thread.sleep(forTimeInterval: 2)
        app.terminate()
        start()
        wait("Das Bild ist nach dem Neustart weg") { self.share(self.blue) > 0.01 }
        photo("3-nach-neustart")
    }

    func testZauberstab() {
        tool("Bild aussuchen").tap()
        tool("Bagger").waitThenTap()
        tool("Farbe 3").tap()
        at(0.4, 0.45).press(forDuration: 0.05, thenDragTo: at(0.6, 0.45))
        at(0.35, 0.65).press(forDuration: 0.05, thenDragTo: at(0.65, 0.65))
        tool("Lebendig machen").tap()
        // Auf GitHubs Macs dauert die Verwandlung länger als auf einem iPad
        Thread.sleep(forTimeInterval: 12)
        photo("4-lebendig")
        let before = middle()
        wait("Der Bagger bewegt sich nicht") { self.middle() != before }
    }

    func testKaufen() {
        parents()
        photo("5-erwachsene")
        app.buttons["Mehr Bilder"].tap()
        // Preise kommen aus Fingerfarben.storekit, der Kauf läuft durch das echte StoreKit
        let price = app.buttons.matching(NSPredicate(format: "label CONTAINS '2,99' OR label CONTAINS '2.99'")).firstMatch
        XCTAssertTrue(price.waitForExistence(timeout: 20), "Keine Preise vom App Store")
        photo("6-pakete")
        price.tap()
        XCTAssertTrue(app.buttons["Gekauft"].waitForExistence(timeout: 20), "Der Kauf kam nicht an")
        photo("7-gekauft")
        app.buttons["Zurück zum Malen"].tap()
        tool("Bild aussuchen").tap()
        XCTAssertTrue(tool("Radlader").waitForExistence(timeout: 10), "Das gekaufte Bild fehlt im Bilderbuch")
        photo("8-bilderbuch")
    }

    func testTeilen() {
        tool("Bild aussuchen").tap()
        tool("Bagger").waitThenTap()
        parents()
        app.buttons["Bild speichern oder teilen"].tap()
        let sheet = app.descendants(matching: .any).matching(NSPredicate(format: "identifier == 'ActivityListView' OR label CONTAINS 'Fingerfarben Bagger'")).firstMatch
        XCTAssertTrue(sheet.waitForExistence(timeout: 20), "Das Teilen-Menü geht nicht auf")
        Thread.sleep(forTimeInterval: 5)
        photo("9-teilen")
    }

    // MARK: Helfer

    private var web: XCUIElement { app.webViews.firstMatch }
    /// Werkzeuge sind Schalter oder Knöpfe, je nachdem, wie iOS sie einordnet
    private func tool(_ name: String) -> XCUIElement {
        app.webViews.descendants(matching: .any).matching(NSPredicate(format: "label == %@", name)).firstMatch
    }
    private func at(_ x: Double, _ y: Double) -> XCUICoordinate { web.coordinate(withNormalizedOffset: CGVector(dx: x, dy: y)) }

    private func start() {
        app.launch()
        XCTAssertTrue(tool("Farbe 1").waitForExistence(timeout: 60), "Das Malspiel erscheint nicht")
        // Direkt nach dem Hochfahren des Simulators liegen die Knöpfe laut XCUITest eine Weile außerhalb des Bildschirms
        let button = tool("Für Erwachsene: gedrückt halten")
        var wrong = 0
        wait("Die Knöpfe sind nicht erreichbar", tries: 60) {
            let frame = button.frame, window = self.app.frame, inside = window.contains(frame)
            print("LAGE", wrong, frame, window, self.web.frame, self.screen.size, inside)
            if !inside { wrong += 1; if wrong == 1 || wrong == 10 { self.photo("schief-\(wrong)") } }
            return inside && button.isHittable
        }
    }

    private func parents() {
        tool("Für Erwachsene: gedrückt halten").press(forDuration: 3.5)
        let sum = app.staticTexts.matching(NSPredicate(format: "label CONTAINS '×'")).firstMatch
        XCTAssertTrue(sum.waitForExistence(timeout: 10), "Die Rechenaufgabe fehlt")
        let numbers = sum.label.split { !$0.isNumber }.compactMap { Int($0) }
        for digit in String(numbers[0] * numbers[1]) { app.buttons[String(digit)].tap() }
        XCTAssertTrue(app.buttons["Weiter malen"].waitForExistence(timeout: 10))
    }

    private func clearSheet() {
        parents()
        app.buttons["Dieses Blatt leeren"].tap()
        app.buttons["Wirklich leeren? Noch einmal tippen"].waitThenTap()
        wait("Das Blatt ist nicht leer") { self.share { $0 > 235 && $1 > 235 && $2 > 220 } > 0.9 }
    }

    /// Der ganze Bildschirm: app.screenshot() schneidet im Querformat falsch ab
    private var screen: UIImage { XCUIScreen.main.screenshot().image }

    private func photo(_ name: String) {
        // Neu gezeichnet, damit das Bild überall aufrecht steht
        let full = screen, png = UIGraphicsImageRenderer(size: full.size).pngData { _ in full.draw(at: .zero) }
        let picture = XCTAttachment(data: png, uniformTypeIdentifier: "public.png")
        picture.name = name
        picture.lifetime = .keepAlways
        add(picture)
    }

    private let blue: (UInt8, UInt8, UInt8) -> Bool = { $2 > 180 && $0 < 110 }

    /// Anteil der Bildpunkte in der Mitte des Blatts, auf die die Farbe passt
    private func share(_ fits: (UInt8, UInt8, UInt8) -> Bool) -> Double {
        let px = middle()
        let hits = stride(from: 0, to: px.count, by: 4).filter { fits(px[$0], px[$0 + 1], px[$0 + 2]) }.count
        return Double(hits) / Double(max(1, px.count / 4))
    }

    /// Die Mitte des Bildschirms als RGBA, verkleinert auf 100 × 100. Links und rechts liegen die Farbtöpfe.
    private func middle() -> [UInt8] {
        let side = 100, full = screen
        guard let space = CGColorSpace(name: CGColorSpace.sRGB),
              let g = CGContext(data: nil, width: side, height: side, bitsPerComponent: 8, bytesPerRow: side * 4, space: space,
                                bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue) else { return [] }
        UIGraphicsPushContext(g)
        full.draw(in: CGRect(x: -side / 2, y: -side / 2, width: side * 2, height: side * 2))
        UIGraphicsPopContext()
        guard let data = g.data else { return [] }
        return Array(UnsafeRawBufferPointer(start: data, count: side * side * 4))
    }

    private func wait(_ problem: String, tries: Int = 20, until done: () -> Bool) {
        for _ in 0..<tries {
            if done() { return }
            Thread.sleep(forTimeInterval: 0.5)
        }
        photo("fehler")
        XCTFail(problem)
    }
}

private extension XCUIElement {
    @MainActor func waitThenTap() {
        XCTAssertTrue(waitForExistence(timeout: 10), "\(self) fehlt")
        tap()
    }
}
