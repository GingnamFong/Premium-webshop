import { Request, Response } from "express";
import { Product } from "@shared/types";
import { WishlistService } from "@api/services/WishlistService";

export class WishlistController {
    private readonly _wishlistService = new WishlistService();

    public async getUserWishlistProducts(req: Request, res: Response): Promise<void> {
        const id: number = parseInt(req.params.id);

        try {
            const wishlistProducts = await this._wishlistService.getUserWishlistProducts(id);
            res.json(wishlistProducts);
        }
        catch (error) {
            res.status(404).json({ error: (error as Error).message });
        }
    }
}
