import { IProductService } from "@api/interfaces/IProductService";
import { Product } from "@shared/types";
import { DatabaseService } from "@api/services/DatabaseService";
import { PoolConnection } from "mysql2/promise";

export class WishlistService {
    private _dbService: DatabaseService = new DatabaseService();

    public async getUserWishlistProducts(userId: number): Promise<{ product_id: number; title: string; price: number }[]> {
        const connection: PoolConnection = await this._dbService.openConnection();

        try {
            const result = await this._dbService.query(connection, "SELECT p.product_id, p.title, p.price FROM wishlist w JOIN wishlist_product wp ON wp.wishlist_id = w.wishlist_id JOIN product p ON p.product_id = wp.product_id WHERE w.user_id = ?", userId);

            return result as { product_id: number; title: string; price: number }[];
        }
        finally {
            connection.release();
        }
    }
}
