import { DatabaseService } from "../services/DatabaseService";
import { PoolConnection } from "mysql2/promise";

export class WishlistRepository {
    /**
     * Maak een nieuwe instantie van WishlistRepository aan.
     * @param db De database service voor het uitvoeren van queries.
     */
    public constructor(private readonly db: DatabaseService) {}

    /**
     * Haal de wishlist ID op van een gebruiker.
     * @param userId Het ID van de gebruiker.
     * @returns Het wishlist ID of null als er geen wishlist bestaat voor deze gebruiker.
     */
    public async getWishlistId(userId: number): Promise<number | null> {
        const connection: PoolConnection = await this.db.openConnection();
        try {
            const wishlistResult: { wishlist_id: number }[] = await this.db.query<{ wishlist_id: number }[]>(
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

    /**
     * Voeg een product toe aan de wishlist van een gebruiker.
     * @param userId Het ID van de gebruiker.
     * @param productId Het ID van het product dat toegevoegd moet worden.
     * @throws Error als er geen wishlist bestaat voor de gebruiker.
     */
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

    /**
     * Haal alle producten uit de wishlist van een gebruiker op.
     * @param userId Het ID van de gebruiker.
     * @returns Een lijst van producten met hun ID, titel en prijs.
     */
    public async getWishlistProducts(userId: number): Promise<{ product_id: number; title: string; price: number }[]> {
        const connection: PoolConnection = await this.db.openConnection();
        try {
            const result: { product_id: number; title: string; price: number }[] = await this.db.query<{ product_id: number; title: string; price: number }[]>(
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
