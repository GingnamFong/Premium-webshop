import { Product } from "@shared/types";
import { DatabaseService } from "@api/services/DatabaseService";
import { PoolConnection } from "mysql2/promise";
import { ErrorAPI } from "@api/errors/errorHandler";

export class ProductRepository {
    /**
     * Maak een nieuwe instantie van ProductRepository aan.
     * @param db De database service voor het uitvoeren van queries.
     */
    public constructor(private readonly db: DatabaseService) {}

    /**
     * Geeft het product met het opgegeven ID terug (asynchroon).
     * @param productId Het unieke ID van het product.
     * @returns Een Promise met het gevonden product.
     * @throws {ErrorAPI} 500 - Interne serverfout bij het ophalen van het product.
     */
    public async getProduct(productId: number): Promise<Product> {
        const connection: PoolConnection = await this.db.openConnection();

        try {
            const query: string = "SELECT * FROM product WHERE product_id = ?";
            // Deze query retourneert altijd maximaal één product vanwege de unieke product_id
            const result: Product[] = await this.db.query<Product[]>(connection, query, productId);

            return result[0];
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
     * Haalt alle standaard producten op uit de database.
     * @returns Een Promise met alle producten die een 'standard' editie hebben.
     * @throws {ErrorAPI} 500 - Interne serverfout bij het ophalen van alle producten.
     */
    public async getAllProducts(): Promise<Product[]> {
        const connection: PoolConnection = await this.db.openConnection();

        try {
            const query: string = "SELECT * FROM product WHERE editions = 'standard'";
            const result: Product[] = await this.db.query<Product[]>(connection, query);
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

    /**
     * Haalt alle product-edities op (standaard, collectors, premium).
     * @returns Een Promise met producten die behoren tot een van de edities.
     * @throws {ErrorAPI} 500 - Interne serverfout bij het ophalen van product edities.
     */
    public async getProductEditions(): Promise<Product[]> {
        const connection: PoolConnection = await this.db.openConnection();

        try {
            const query: string = `
            SELECT * 
            FROM product 
            WHERE editions IN ('standard', 'collectors', 'premium')
        `;
            const result: Product[] = await this.db.query<Product[]>(connection, query);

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
