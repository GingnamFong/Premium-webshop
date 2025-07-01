import { ErrorAPI } from "@api/errors/errorHandler";
import { DatabaseService } from "../services/DatabaseService";
import { PoolConnection } from "mysql2/promise";
import { WishlistProduct } from "@shared/types";

export class WishlistRepository {
    /**
     * Maak een nieuwe instantie van WishlistRepository aan.
     * @param db De database service voor het uitvoeren van queries.
     */
    public constructor(private readonly db: DatabaseService) {}

    /**
     * Haal de wishlist ID op van een gebruiker.
     * @param userId Het ID van de gebruiker.
     * @returns Een Promise van de wishlist ID of null als er geen wishlist bestaat voor deze gebruiker.
     * @throws {ErrorAPI} 500 - Interne serverfout bij het ophalen van de wishlist.
     */
    public async getWishlistId(userId: number): Promise<number | null> {
        const connection: PoolConnection = await this.db.openConnection();
        try {
            const wishlistResult: { wishlist_id: number }[] = await this.db.query<{ wishlist_id: number }[]>(
                connection,
                "SELECT wishlist_id FROM wishlist WHERE user_id = ?",
                userId
            );
            return wishlistResult[0].wishlist_id;
        }
        catch (error) {
            await connection.rollback();
            throw new ErrorAPI(500, (error as Error).message);
        }
        finally {
            connection.release();
        }
    }

    /**
     * Voeg een product toe aan de wishlist van een gebruiker.
     * @param userId Het ID van de gebruiker.
     * @param productId Het ID van het product dat toegevoegd moet worden.
     * @throws {ErrorAPI} 500 - Interne serverfout bij het toevoegen van een product aan de wishlist.
     */
    public async addProductToWishlist(userId: number, productId: number): Promise<void> {
        const connection: PoolConnection = await this.db.openConnection();
        try {
            await connection.beginTransaction();

            const wishlistId: number | null = await this.getWishlistId(userId);

            await this.db.query(
                connection,
                "INSERT INTO wishlist_product (wishlist_id, product_id) VALUES (?, ?)",
                wishlistId,
                productId
            );

            await connection.commit();
        }
        catch (error) {
            await connection.rollback();
            throw new ErrorAPI(500, (error as Error).message);
        }
        finally {
            connection.release();
        }
    }

    /**
 * Haal alle producten uit de wishlist van een gebruiker op.
 * @param userId Het ID van de gebruiker.
 * @returns Een Promise met een lijst van producten met hun ID, titel en prijs.
 * @throws {ErrorAPI} 500 - Interne serverfout bij het ophalen van de wishlist-producten.
 */
    public async getWishlistProducts(userId: number): Promise<WishlistProduct[]> {
        const connection: PoolConnection = await this.db.openConnection();
        try {
            const result: WishlistProduct[] = await this.db.query<WishlistProduct[]>(
                connection,
            `
            SELECT p.product_id, p.title, p.price
            FROM wishlist w
            JOIN wishlist_product wp ON wp.wishlist_id = w.wishlist_id
            JOIN product p ON p.product_id = wp.product_id
            WHERE w.user_id = ?`,
            userId
            );
            return result;
        }
        catch (error) {
            await connection.rollback();
            throw new ErrorAPI(500, (error as Error).message);
        }
        finally {
            connection.release();
        }
    }
}
