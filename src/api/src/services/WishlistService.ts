import { WishlistRepository } from "@api/repositories/WishlistRepository";
import { WishlistProduct } from "@shared/types";

export class WishlistService {
    public constructor(private readonly wishlistRepo: WishlistRepository) {}

    public async getUserWishlistProducts(userId: number): Promise<WishlistProduct[]> {
        return this.wishlistRepo.getWishlistProducts(userId);
    }

    public async addProductToWishlist(userId: number, productId: number): Promise<void> {
        await this.wishlistRepo.addProductToWishlist(userId, productId);
    }
}
