import SwiftUI
import UIKit

/// Das Startbild: eine gemalte Hand. Sie stellt sich auf den Kopf, die Finger werden Beine, der Daumen wird Hals und Kopf, und der Dinosaurier läuft davon.
/// Liegt nur darüber: Nichts wartet darauf, und Finger gehen hindurch. Das Standbild davor ist LaunchScreen.storyboard, gleich gebaut.
struct Splash: UIViewRepresentable {
    func makeUIView(context: Context) -> SplashView { SplashView(frame: UIScreen.main.bounds) }
    func updateUIView(_ view: SplashView, context: Context) {}
}

extension Notification.Name {
    /// Die Bilderauswahl ist zu sehen
    static let pageShown = Notification.Name("FingerfarbenPageShown")
    /// Das Kind tippt schon
    static let pageTouched = Notification.Name("FingerfarbenPageTouched")
}

final class SplashView: UIView {
    /// Falls die Seite sich nie meldet
    private static let longest: TimeInterval = 6
    /// Verwandlung, danach ein Schritt der Beine und wie weit sie ausschlagen
    private static let change: TimeInterval = 0.75, pace: TimeInterval = 0.17, swing = 0.19
    private static let fill = 0.8
    private let sheet = UIImageView(image: UIImage(named: "StartSheet"))
    /// Außen Ort und Schatten, innen die Hand, die sich dreht
    private let animal = UIView(frame: CGRect(origin: .zero, size: HandPart.size))
    private let hand = UIView(frame: CGRect(origin: .zero, size: HandPart.size))
    private var parts: [String: UIImageView] = [:]
    /// iOS zeigt sein Standbild noch, wenn die Ansicht längst da ist. Erst wenn so viele Bilder flüssig liefen, ist die Hand wirklich zu sehen, spätestens aber nach dieser Zeit im Vordergrund.
    private static let smoothFrames = 12, latest: CFTimeInterval = 1.5
    private var link: CADisplayLink?
    private var last: CFTimeInterval = 0, since: CFTimeInterval = 0, smooth = 0
    private var awake = false, changed = false, shown = false, walking = false, gone = false
    private var calm: Bool { UIAccessibility.isReduceMotionEnabled }

    override init(frame: CGRect) {
        super.init(frame: frame)
        isUserInteractionEnabled = false
        clipsToBounds = true
        sheet.contentMode = .scaleAspectFill
        addSubview(sheet)
        addSubview(animal)
        animal.addSubview(hand)
        for part in HandPart.all {
            let view = UIImageView(image: UIImage(named: "Start-\(part.name)"))
            view.layer.anchorPoint = part.pivot
            view.frame = part.frame
            // Was erst noch wächst, ist in der Hand nicht zu sehen
            view.isHidden = part.late
            (part.parent.flatMap { parts[$0] } ?? hand).addSubview(view)
            parts[part.name] = view
        }
        let center = NotificationCenter.default
        center.addObserver(self, selector: #selector(pageShown), name: .pageShown, object: nil)
        center.addObserver(self, selector: #selector(pageTouched), name: .pageTouched, object: nil)
        DispatchQueue.main.asyncAfter(deadline: .now() + Self.longest) { [weak self] in self?.pageShown() }
    }

    required init?(coder: NSCoder) { fatalError("init(coder:) gibt es nicht") }

    override func layoutSubviews() {
        super.layoutSubviews()
        sheet.frame = bounds
        guard !walking else { return }
        // Wie im Storyboard: höchstens 80 % der Höhe und der Breite
        let k = min(bounds.width * Self.fill / HandPart.size.width, bounds.height * Self.fill / HandPart.size.height)
        animal.transform = CGAffineTransform(scaleX: k, y: k)
        animal.center = CGPoint(x: bounds.midX, y: bounds.midY)
    }

    override func didMoveToWindow() {
        super.didMoveToWindow()
        // Die Uhr hält die Ansicht fest, darum mit ihr zusammen aufhören
        if window == nil { link?.invalidate(); link = nil }
        guard window != nil, !awake else { return }
        animal.layer.shadowColor = UIColor(red: 0.12, green: 0.16, blue: 0.23, alpha: 1).cgColor
        animal.layer.shadowOffset = CGSize(width: 20, height: 26)
        animal.layer.shadowRadius = 17
        animal.layer.shadowOpacity = 0.5
        guard !calm, link == nil else { return }
        let link = CADisplayLink(target: self, selector: #selector(tick))
        link.add(to: .main, forMode: .common)
        self.link = link
    }

    @objc private func tick(_ link: CADisplayLink) {
        let gap = link.timestamp - last
        last = link.timestamp
        guard UIApplication.shared.applicationState == .active else { smooth = 0; since = 0; return }
        if since == 0 { since = last }
        smooth = gap < 0.05 ? smooth + 1 : 0
        guard smooth >= Self.smoothFrames || last - since >= Self.latest else { return }
        link.invalidate()
        self.link = nil
        become()
    }

    /// Hält den Endwert, die Ansicht ist gleich wieder weg
    private func move(_ view: UIView, _ key: String, from: Double, to: Double, after: TimeInterval = 0, lasting: TimeInterval = SplashView.change) {
        let a = CABasicAnimation(keyPath: key)
        a.fromValue = from
        a.toValue = to
        a.beginTime = CACurrentMediaTime() + after
        a.duration = lasting
        a.timingFunction = CAMediaTimingFunction(controlPoints: 0.45, 0, 0.2, 1)
        a.fillMode = .both
        a.isRemovedOnCompletion = false
        view.layer.add(a, forKey: key)
    }

    private func become() {
        awake = true
        move(hand, "transform.rotation.z", from: 0, to: HandPart.wholeTurn * .pi / 180)
        move(hand, "transform.scale", from: 1, to: HandPart.wholeSize)
        move(hand, "transform.translation.x", from: 0, to: HandPart.right * HandPart.size.width)
        move(hand, "transform.translation.y", from: 0, to: HandPart.down * HandPart.size.height)
        for (i, part) in HandPart.all.enumerated() {
            guard let view = parts[part.name] else { continue }
            if part.late {
                // Schwanz, Zacken und Gesicht kommen zum Schluss, einer nach dem anderen
                view.isHidden = false
                move(view, "transform.scale", from: 0.001, to: 1, after: Self.change * 0.6 + Double(i % 6) * 0.03, lasting: 0.22)
            } else {
                move(view, "transform.rotation.z", from: 0, to: part.turn * .pi / 180)
                move(view, "transform.scale.x", from: 1, to: part.wide)
                move(view, "transform.scale.y", from: 1, to: part.long)
            }
        }
        DispatchQueue.main.asyncAfter(deadline: .now() + Self.change) { [weak self] in
            self?.changed = true
            self?.step()
            self?.leave()
        }
    }

    /// Auf der Stelle treten, bis es losgeht
    private func step() {
        for i in 0..<4 {
            let side = i % 2 == 0 ? Self.swing : -Self.swing, a = CAKeyframeAnimation(keyPath: "transform.rotation.z")
            a.values = [0, side, 0, -side, 0]
            a.duration = Self.pace * 2
            a.repeatCount = .infinity
            a.isAdditive = true
            parts["finger\(i)"]?.layer.add(a, forKey: "step")
        }
        let bob = CAKeyframeAnimation(keyPath: "transform.translation.y")
        bob.values = [0, -16, 0]
        bob.duration = Self.pace
        bob.repeatCount = .infinity
        bob.isAdditive = true
        animal.layer.add(bob, forKey: "bob")
    }

    @objc private func pageShown() {
        guard !shown else { return }
        shown = true
        UIView.animate(withDuration: 0.25, delay: 0, options: .curveEaseOut) { self.sheet.alpha = 0 }
        if calm { vanish() } else { leave() }
    }

    /// Erst wenn beides stimmt: Dinosaurier fertig, Bilder da
    private func leave() {
        guard changed, shown, !walking else { return }
        walking = true
        UIView.animate(withDuration: 0.95, delay: 0, options: .curveEaseIn) {
            self.animal.center.x = -self.animal.frame.width * 0.7
        } completion: { _ in self.removeFromSuperview() }
    }

    @objc private func pageTouched() { if shown { vanish() } }

    private func vanish() {
        guard !gone else { return }
        gone = true
        UIView.animate(withDuration: 0.15) { self.alpha = 0 } completion: { _ in self.removeFromSuperview() }
    }
}
