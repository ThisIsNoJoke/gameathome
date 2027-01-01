// Nur in der Fassung mit Käufen (Schalter SHOP, siehe README)
#if SHOP
import StoreKit
import UIKit

/// Bilderpakete als Einmalkäufe über den App Store. Kein eigener Server, kein Konto.
@MainActor
final class Store {
    static let ids = ["fingerfarben.baustelle", "fingerfarben.unterwegs", "fingerfarben.tiere", "fingerfarben.alles"]

    var changed: () -> Void = {}
    private(set) var owned: Set<String> = []
    var ownedList: [String] { owned.sorted() }
    private var products: [String: Product] = [:]
    private var updates: Task<Void, Never>?

    init() {
        // Käufe von anderen Geräten, Freigaben durch Eltern, Erstattungen
        updates = Task { [weak self] in
            for await result in Transaction.updates {
                if case .verified(let transaction) = result { await transaction.finish() }
                await self?.refresh()
            }
        }
    }

    deinit { updates?.cancel() }

    func refresh() async {
        var now: Set<String> = []
        for await result in Transaction.currentEntitlements {
            if case .verified(let transaction) = result, transaction.revocationDate == nil { now.insert(transaction.productID) }
        }
        guard now != owned else { return }
        owned = now
        changed()
    }

    func offers() async -> [[String: String]] {
        if products.count < Self.ids.count, let found = try? await Product.products(for: Self.ids) {
            for product in found { products[product.id] = product }
        }
        return Self.ids.compactMap { id in products[id].map { ["id": id, "price": $0.displayPrice] } }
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

    func restore() async -> Bool {
        do { try await AppStore.sync() } catch { return false }
        await refresh()
        return true
    }
}
#endif
