import { describe, test, expect, beforeEach, vi, Mock } from "vitest";
import { WishlistController } from "../../src/controllers/WishlistController";
import { WishlistService } from "../../src/services/WishlistService";
import { WishlistProduct } from "@shared/types";
import { Request, Response } from "express";

describe("WishlistController", () => {
    let mockService: {
        getUserWishlistProducts: Mock;
        addProductToWishlist: Mock;
    };
    let controller: WishlistController;
    let mockReq: Partial<Request>;
    let mockRes: Partial<Response>;

    beforeEach(() => {
        // Mock service methods
        mockService = {
            getUserWishlistProducts: vi.fn(),
            addProductToWishlist: vi.fn(),
        };

        // Inject mock service into controller
        controller = new WishlistController(mockService as unknown as WishlistService);

        // Mock Express req/res
        mockReq = {
            params: { id: "123" },
        };
        mockRes = {
            json: vi.fn(),
            status: vi.fn().mockReturnThis(),
        };
    });

    test("getUserWishlistProducts returnt wishlist producten", async () => {
        const fakeProducts: WishlistProduct[] = [
            { product_id: 1, title: "Game A", price: 50 },
            { product_id: 2, title: "Game B", price: 70 },
        ];

        mockService.getUserWishlistProducts.mockResolvedValue(fakeProducts);

        await controller.getUserWishlistProducts(
            mockReq as Request,
            mockRes as Response
        );

        expect(mockService.getUserWishlistProducts).toHaveBeenCalledWith(123);
        expect(mockRes.json).toHaveBeenCalledWith(fakeProducts);
    });
});
