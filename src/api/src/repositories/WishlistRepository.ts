import { DatabaseService } from "../services/DatabaseService";
import { PoolConnection } from "mysql2/promise";

export class WishlistRepository {
    public constructor(private readonly db: DatabaseService) {}

    // Haal wishlist id op van een gebruiker, return null als die niet bestaat
    public async getWishlistId(userId: number): Promise<number | null> {
        const connection: PoolConnection = await this.db.openConnection();
        try {
            const wishlistResult: {
                wishlist_id: number;
            }[] = await this.db.query<{ wishlist_id: number }[]>(
                connection,
                "SELECT wishlist_id FROM wishlist WHERE user_id = ?",
                userId
            );
            if (wishlistResult.length === 0) {
                return null;
            }
            return wishlistResult[0].wishlist_id;
        }
        finally {
            connection.release();
        }
    }

    // Voeg product toe aan bestaande wishlist, gooi error als wishlist niet bestaat
    public async addProductToWishlist(userId: number, productId: number): Promise<void> {
        const connection: PoolConnection = await this.db.openConnection();
        try {
            await connection.beginTransaction();

            const wishlistId: number | null = await this.getWishlistId(userId);
            if (wishlistId === null) {
                throw new Error("Wishlist bestaat niet voor deze gebruiker.");
            }

            await this.db.query(
                connection,
                "INSERT INTO wishlist_product (wishlist_id, product_id) VALUES (?, ?)",
                wishlistId,
                productId
            );

            await connection.commit();
        }
        catch (err) {
            await connection.rollback();
            throw err;
        }
        finally {
            connection.release();
        }
    }

    // Haal producten uit wishlist op
    public async getWishlistProducts(userId: number): Promise<{ product_id: number; title: string; price: number }[]> {
        const connection: PoolConnection = await this.db.openConnection();
        try {
            const result: {
                product_id: number;
                title: string;
                price: number;
            }[] = await this.db.query<{ product_id: number; title: string; price: number }[]>(
                connection,
                `SELECT p.product_id, p.title, p.price
                 FROM wishlist w
                 JOIN wishlist_product wp ON wp.wishlist_id = w.wishlist_id
                 JOIN product p ON p.product_id = wp.product_id
                 WHERE w.user_id = ?`,
                userId
            );
            return result;
        }
        finally {
            connection.release();
        }
    }
}
