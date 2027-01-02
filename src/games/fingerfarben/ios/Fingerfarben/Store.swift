// Nur in der Fassung mit Käufen (Schalter SHOP, siehe README)
#if SHOP && !PROBE
import StoreKit
import UIKit

/// Das Abo über den App Store, monatlich oder jährlich. Kein eigener Server, kein Konto.
@MainActor
final class Store {
    static let ids = ["fingerfarben.abo.jahr", "fingerfarben.abo.monat"]

    var changed: () -> Void = {}
    /// Zuletzt bekannter Stand aus einer Datei: So geht die App sofort auf, ohne auf StoreKit zu warten
    private(set) var owned: Set<String> = {
        guard let data = try? Data(contentsOf: Store.file), let ids = try? JSONDecoder().decode(Set<String>.self, from: data) else { return [] }
        return ids
    }()
    private static let file = URL.applicationSupportDirectory.appending(path: "kaeufe.json")
    var ownedList: [String] { owned.sorted() }
    private var products: [String: Product] = [:]
    private var updates: Task<Void, Never>?

    init() {
        // Abos von anderen Geräten, Freigaben durch Eltern, Verlängerungen, Erstattungen
        updates = Task { [weak self] in
            for await result in Transaction.updates {
                if case .verified(let transaction) = result { await transaction.finish() }
                await self?.refresh()
            }
        }
    }

    deinit { updates?.cancel() }

    /// Das Ende eines Abos meldet StoreKit nicht von selbst: Bridge fragt deshalb jedes Mal nach, wenn die App nach vorn kommt
    func refresh() async {
        var now: Set<String> = []
        for await result in Transaction.currentEntitlements {
            if case .verified(let transaction) = result, transaction.revocationDate == nil { now.insert(transaction.productID) }
        }
        guard now != owned else { return }
        owned = now
        try? FileManager.default.createDirectory(at: URL.applicationSupportDirectory, withIntermediateDirectories: true)
        try? JSONEncoder().encode(now).write(to: Self.file, options: .atomic)
        changed()
    }

    func offers() async -> [[String: String]] {
        if products.count < Self.ids.count, let found = try? await Product.products(for: Self.ids) {
            for product in found { products[product.id] = product }
        }
        return Self.ids.compactMap { id in products[id].map(Self.offer) }
    }

    private static func offer(_ product: Product) -> [String: String] {
        var offer = ["id": product.id, "price": product.displayPrice]
        // Jahrespreis auf den Monat umgerechnet, in Währung und Schreibweise des Stores
        if let period = product.subscription?.subscriptionPeriod, period.unit == .year {
            offer["month"] = (product.price / Decimal(12 * period.value)).formatted(product.priceFormatStyle)
        }
        return offer
    }

    func buy(_ id: String, in scene: UIWindowScene) async -> String {
        guard let product = products[id] else { return "failed" }
        do {
            switch try await product.purchase(confirmIn: scene) {
            case .success(.verified(let transaction)):
                await transaction.finish()
                await refresh()
                return "ok"
            case .success(.unverified): return "failed"
            case .pending: return "pending"
            case .userCancelled: return "cancelled"
            @unknown default: return "failed"
            }
        } catch {
            return "failed"
        }
    }

    /// Apples eigene Ansicht zum Wechseln und Kündigen
    func manage(in scene: UIWindowScene) async -> Bool {
        do { try await AppStore.showManageSubscriptions(in: scene) } catch { return false }
        await refresh()
        return true
    }

    func restore() async -> Bool {
        do { try await AppStore.sync() } catch { return false }
        await refresh()
        return true
    }
}
#endif
