import SwiftUI
import UIKit

/// Das Startbild: ein Handabdruck auf gemaltem Grund. Er macht die Augen auf, tritt auf der Stelle und läuft davon, sobald die Bilder da sind.
/// Liegt nur darüber: Nichts wartet auf ihn, und Finger gehen durch ihn hindurch. Das Standbild davor ist LaunchScreen.storyboard, gleich gebaut.
struct Splash: UIViewRepresentable {
    func makeUIView(context: Context) -> SplashView { SplashView(frame: UIScreen.main.bounds) }
    func updateUIView(_ view: SplashView, context: Context) {}
}

extension Notification.Name {
    /// Die Bilderauswahl ist zu sehen
    static let pageShown = Notification.Name("FingerfarbenPageShown")
}

final class SplashView: UIView {
    /// Falls die Seite sich nie meldet
    private static let longest: TimeInterval = 6
    /// Takt der Beine und Ausschlag
    private static let pace: TimeInterval = 0.17, swing = 0.2
    private let sheet = UIImageView(image: UIImage(named: "StartSheet"))
    private let animal = UIView(frame: CGRect(origin: .zero, size: HandParts.size))
    private var parts: [String: UIImageView] = [:]
    private var leaving = false
    private var calm: Bool { UIAccessibility.isReduceMotionEnabled }

    override init(frame: CGRect) {
        super.init(frame: frame)
        isUserInteractionEnabled = false
        clipsToBounds = true
        sheet.contentMode = .scaleAspectFill
        addSubview(sheet)
        addSubview(animal)
        for part in HandParts.all {
            let view = UIImageView(image: UIImage(named: "Start-\(part.name)"))
            // Beine drehen sich oben in der Hüfte
            if part.name.hasPrefix("leg") { view.layer.anchorPoint = CGPoint(x: 0.5, y: 0.1) }
            view.frame = part.frame
            animal.addSubview(view)
            parts[part.name] = view
        }
        NotificationCenter.default.addObserver(self, selector: #selector(leave), name: .pageShown, object: nil)
        DispatchQueue.main.asyncAfter(deadline: .now() + Self.longest) { [weak self] in self?.leave() }
    }

    required init?(coder: NSCoder) { fatalError("init(coder:) gibt es nicht") }

    override func layoutSubviews() {
        super.layoutSubviews()
        sheet.frame = bounds
        guard !leaving else { return }
        // Wie im Storyboard: höchstens 62 % der Höhe und 70 % der Breite
        let k = min(bounds.width * 0.7 / HandParts.size.width, bounds.height * 0.62 / HandParts.size.height)
        animal.transform = CGAffineTransform(scaleX: k, y: k)
        animal.center = CGPoint(x: bounds.midX, y: bounds.midY)
    }

    override func didMoveToWindow() {
        super.didMoveToWindow()
        if window != nil, !leaving { wake() }
    }

    /// Auge auf, Schatten darunter, Beine in Bewegung
    private func wake() {
        animal.layer.shadowColor = UIColor(red: 0.12, green: 0.16, blue: 0.23, alpha: 1).cgColor
        animal.layer.shadowOffset = CGSize(width: 20, height: 26)
        animal.layer.shadowRadius = 17
        animal.layer.shadowOpacity = 0.5
        guard !calm else { return }
        let shade = CABasicAnimation(keyPath: "shadowOpacity")
        shade.fromValue = 0
        shade.duration = 0.2
        animal.layer.add(shade, forKey: "shade")
        let pop = CASpringAnimation(keyPath: "transform.scale")
        pop.fromValue = 0.01
        pop.toValue = 1
        pop.damping = 11
        pop.stiffness = 420
        pop.duration = pop.settlingDuration
        parts["face"]?.layer.add(pop, forKey: "pop")
        for (i, name) in ["leg0", "leg1", "leg2", "leg3"].enumerated() {
            let step = CABasicAnimation(keyPath: "transform.rotation.z")
            step.fromValue = i % 2 == 0 ? -Self.swing : Self.swing
            step.toValue = i % 2 == 0 ? Self.swing : -Self.swing
            step.duration = Self.pace
            step.autoreverses = true
            step.repeatCount = .infinity
            step.timingFunction = CAMediaTimingFunction(name: .easeInEaseOut)
            // Aus dem Stand loslaufen: in der Mitte des Schritts anfangen
            step.timeOffset = Self.pace / 2
            parts[name]?.layer.add(step, forKey: "step")
        }
        let bob = CABasicAnimation(keyPath: "transform.translation.y")
        bob.byValue = -16
        bob.duration = Self.pace / 2
        bob.autoreverses = true
        bob.repeatCount = .infinity
        bob.isAdditive = true
        animal.layer.add(bob, forKey: "bob")
    }

    /// Der Grund verschwindet sofort, die Hand läuft noch über die Bilder hinweg nach links hinaus
    @objc private func leave() {
        guard !leaving else { return }
        leaving = true
        UIView.animate(withDuration: 0.25, delay: 0, options: .curveEaseOut) {
            self.sheet.alpha = 0
            if self.calm { self.animal.alpha = 0 }
        } completion: { _ in if self.calm { self.removeFromSuperview() } }
        guard !calm else { return }
        UIView.animate(withDuration: 0.95, delay: 0, options: .curveEaseIn) {
            self.animal.center.x = -self.animal.frame.width * 0.6
        } completion: { _ in self.removeFromSuperview() }
    }
}
