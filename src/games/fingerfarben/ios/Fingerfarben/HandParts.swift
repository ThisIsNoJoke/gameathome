import CoreGraphics

/// Erzeugt von art/build.ts: wo die Teile des Handabdrucks im Bild "StartHand" liegen, von hinten nach vorn
enum HandParts {
    static let size = CGSize(width: 908, height: 937)
    static let all: [(name: String, frame: CGRect)] = [
        ("leg3", CGRect(x: 692, y: 414, width: 216, height: 390)),
        ("leg1", CGRect(x: 347, y: 473, width: 193, height: 464)),
        ("leg2", CGRect(x: 532, y: 476, width: 179, height: 446)),
        ("leg0", CGRect(x: 165, y: 441, width: 221, height: 420)),
        ("body", CGRect(x: 0, y: 0, width: 858, height: 611)),
        ("face", CGRect(x: 16, y: 17, width: 137, height: 142)),
    ]
}
