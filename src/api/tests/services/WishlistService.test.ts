import { describe, test, expect, beforeEach, vi, Mock } from "vitest";
import { WishlistService } from "../../src/services/WishlistService";
import { WishlistRepository } from "../../src/repositories/WishlistRepository";
import { DatabaseService } from "../../src/services/DatabaseService";
import { PoolConnection } from "mysql2/promise";
import { WishlistProduct } from "@shared/types";

describe("WishlistService", () => {
    let mockDbService: Partial<DatabaseService> & {
        query: Mock;
        openConnection: Mock;
    };
    let mockConnection: Partial<PoolConnection>;
    let wishlistRepo: WishlistRepository;
    let wishlistService: WishlistService;

    beforeEach(() => {
        mockConnection = {
            release: vi.fn(),
            beginTransaction: vi.fn(),
            commit: vi.fn(),
            rollback: vi.fn(),
        };

        mockDbService = {
            query: vi.fn(),
            openConnection: vi.fn().mockResolvedValue(mockConnection),
        };

        wishlistRepo = new WishlistRepository(mockDbService as unknown as DatabaseService);
        wishlistService = new WishlistService(wishlistRepo);
    });

    test("haalt producten uit de wishlist van een gebruiker op", async () => {
        const fakeWishlistProducts: WishlistProduct[] = [
            { product_id: 1, title: "Game A", price: 50 },
            { product_id: 2, title: "Game B", price: 70 },
        ];

        mockDbService.query.mockResolvedValue(fakeWishlistProducts);

        const result: WishlistProduct[] = await wishlistService.getUserWishlistProducts(123);

        expect(mockDbService.openConnection).toHaveBeenCalled();
        expect(mockDbService.query).toHaveBeenCalledWith(
            mockConnection,
            expect.stringContaining("SELECT p.product_id"),
            123
        );
        expect(mockConnection.release).toHaveBeenCalled();
        expect(result).toEqual(fakeWishlistProducts);
    });

    test("voegt een product toe aan de wishlist van een gebruiker", async () => {
        // Simuleer een bestaande wishlist_id
        mockDbService.query.mockImplementationOnce(() =>
            Promise.resolve([{ wishlist_id: 42 }]) // getWishlistId
        );

        // Simuleer succesvolle insert
        mockDbService.query.mockImplementationOnce(() => Promise.resolve({}));

        await wishlistService.addProductToWishlist(123, 456);

        expect(mockDbService.openConnection).toHaveBeenCalled();
        expect(mockConnection.beginTransaction).toHaveBeenCalled();
        expect(mockDbService.query).toHaveBeenCalledWith(
            mockConnection,
            "SELECT wishlist_id FROM wishlist WHERE user_id = ?",
            123
        );
        expect(mockDbService.query).toHaveBeenCalledWith(
            mockConnection,
            "INSERT INTO wishlist_product (wishlist_id, product_id) VALUES (?, ?)",
            42,
            456
        );
        expect(mockConnection.commit).toHaveBeenCalled();
        expect(mockConnection.release).toHaveBeenCalled();
    });
});
