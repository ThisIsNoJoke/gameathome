import AVFAudio
import SwiftUI

@main
struct FingerfarbenApp: App {
    init() {
        // Stummschalter gilt, Musik im Hintergrund läuft weiter
        try? AVAudioSession.sharedInstance().setCategory(.ambient)
        PaintView.warmUp()
    }

    var body: some Scene {
        WindowGroup {
            PaintView()
                .ignoresSafeArea()
                .statusBarHidden()
                .persistentSystemOverlays(.hidden)
                // Wischen vom Rand gehört beim Malen dem Kind: erst der zweite Wisch bedient das iPad
                .defersSystemGestures(on: .all)
                .overlay { Splash().ignoresSafeArea().allowsHitTesting(false) }
                .background(Color(red: 0.2, green: 0.27, blue: 0.3))
                .onAppear { UIApplication.shared.isIdleTimerDisabled = true }
        }
    }
}
