import CoreGraphics

/// Erzeugt von art/build.ts aus dem Gerüst in art/art.ts: die Teile der Hand, von hinten nach vorn, und wie sie als Dinosaurier stehen
struct HandPart {
    let name: String
    /// Lage im Elternteil, sonst in der Hand
    let frame: CGRect
    /// Gelenk, als Anteil der eigenen Größe
    let pivot: CGPoint
    /// Grad, Breite und Länge als Dinosaurier
    let turn, wide, long: Double
    /// Wächst erst beim Verwandeln
    let late: Bool
    let parent: String?

    static let size = CGSize(width: 872, height: 940)
    static let wholeTurn: Double = 180, wholeSize = 0.84, right = 0.06, down = 0.1
    static let all = [
        HandPart(name: "tail", frame: CGRect(x: -102, y: 457, width: 422, height: 274), pivot: CGPoint(x: 0.637, y: 0.839), turn: 0, wide: 1, long: 1, late: true, parent: nil),
        HandPart(name: "spike0", frame: CGRect(x: 428, y: 738, width: 141, height: 197), pivot: CGPoint(x: 0.525, y: 0.401), turn: 0, wide: 1, long: 1, late: true, parent: nil),
        HandPart(name: "spike1", frame: CGRect(x: 356, y: 778, width: 119, height: 239), pivot: CGPoint(x: 0.597, y: 0.351), turn: 0, wide: 1, long: 1, late: true, parent: nil),
        HandPart(name: "spike2", frame: CGRect(x: 278, y: 799, width: 120, height: 251), pivot: CGPoint(x: 0.492, y: 0.311), turn: 0, wide: 1, long: 1, late: true, parent: nil),
        HandPart(name: "spike3", frame: CGRect(x: 197, y: 778, width: 124, height: 239), pivot: CGPoint(x: 0.387, y: 0.351), turn: 0, wide: 1, long: 1, late: true, parent: nil),
        HandPart(name: "spike4", frame: CGRect(x: 102, y: 737, width: 147, height: 198), pivot: CGPoint(x: 0.456, y: 0.404), turn: 0, wide: 1, long: 1, late: true, parent: nil),
        HandPart(name: "finger3", frame: CGRect(x: 0, y: 230, width: 228, height: 433), pivot: CGPoint(x: 0.732, y: 0.801), turn: 13, wide: 1, long: 0.86, late: false, parent: nil),
        HandPart(name: "finger1", frame: CGRect(x: 312, y: 0, width: 171, height: 635), pivot: CGPoint(x: 0.415, y: 0.83), turn: 0, wide: 1, long: 0.66, late: false, parent: nil),
        HandPart(name: "finger2", frame: CGRect(x: 154, y: 53, width: 185, height: 590), pivot: CGPoint(x: 0.622, y: 0.82), turn: 1, wide: 1, long: 0.72, late: false, parent: nil),
        HandPart(name: "finger0", frame: CGRect(x: 430, y: 110, width: 217, height: 540), pivot: CGPoint(x: 0.3, y: 0.846), turn: -2, wide: 1, long: 0.76, late: false, parent: nil),
        HandPart(name: "palm", frame: CGRect(x: 79, y: 454, width: 542, height: 486), pivot: CGPoint(x: 0.476, y: 0.459), turn: 0, wide: 1.12, long: 0.88, late: false, parent: nil),
        HandPart(name: "thumb", frame: CGRect(x: 353, y: 407, width: 519, height: 424), pivot: CGPoint(x: 0.249, y: 0.778), turn: 98, wide: 1, long: 1, late: false, parent: nil),
        HandPart(name: "face", frame: CGRect(x: 371, y: 23, width: 119, height: 102), pivot: CGPoint(x: 0.479, y: 0.618), turn: 0, wide: 1, long: 1, late: true, parent: "thumb"),
    ]
}
