import { Request, Response } from "express";
import { WishlistService } from "@api/services/WishlistService";
import { DatabaseService } from "@api/services/DatabaseService";
import { WishlistRepository } from "@api/repositories/WishlistRepository";

type WishlistProduct = {
    product_id: number;
    title: string;
    price: number;
};

export class WishlistController {
    private readonly _wishlistService: WishlistService;

    public constructor(wishlistService?: WishlistService) {
        if (wishlistService) {
            this._wishlistService = wishlistService;
        }
        else {
            const db: DatabaseService = DatabaseService.getInstance();
            const wishlistRepo: WishlistRepository = new WishlistRepository(db);
            this._wishlistService = new WishlistService(wishlistRepo);
        }
    }

    public async addProductToWishlist(req: Request, res: Response): Promise<void> {
        const userId: number = parseInt(req.params.userId);
        const productId: number = parseInt(req.params.productId);

        try {
            await this._wishlistService.addProductToWishlist(userId, productId);
            res.status(201).json({ message: "Product succesvol toegevoegd aan wishlist." });
        }
        catch (error: unknown) {
            if (error instanceof Error) {
                res.status(400).json({ error: error.message });
            }
            else {
                res.status(500).json({ error: "Onbekende fout opgetreden." });
            }
        }
    }

    public async getUserWishlistProducts(req: Request, res: Response): Promise<void> {
        const id: number = parseInt(req.params.id);

        try {
            const wishlistProducts: WishlistProduct[] =
            await this._wishlistService.getUserWishlistProducts(id);
            res.json(wishlistProducts);
        }
        catch (error: unknown) {
            if (error instanceof Error) {
                const errorMessage: string = error.message;
                res.status(404).json({ error: errorMessage });
            }
            else {
                res.status(500).json({ error: "Onbekende fout opgetreden." });
            }
        }
    }
}
