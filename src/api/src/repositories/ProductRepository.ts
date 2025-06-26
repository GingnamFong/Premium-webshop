import { Product } from "@shared/types";
import { DatabaseService } from "@api/services/DatabaseService";
import { PoolConnection } from "mysql2/promise";

export class ProductRepository {
    /**
     * Maak een nieuwe instantie van ProductRepository aan.
     * @param db De database service voor het uitvoeren van queries.
     */
    public constructor(private readonly db: DatabaseService) {}

    /**
     * Haal een product op basis van het product ID.
     * @param productId Het unieke ID van het product.
     * @returns Het gevonden product.
     * @throws Error als er geen product gevonden wordt met het opgegeven ID.
     */
    public async getProduct(productId: number): Promise<Product> {
        const connection: PoolConnection = await this.db.openConnection();

        try {
            const query: string = "SELECT * FROM product WHERE product_id = ?";
            const result: Product[] = await this.db.query<Product[]>(connection, query, productId);

            if (result.length === 0) {
                throw new Error(`Product met ID ${productId} niet gevonden.`);
            }

            return result[0];
        }
        finally {
            connection.release();
        }
    }

    /**
     * Haal alle standaard producten op uit de database.
     * @returns Een array van producten met de editie 'standard'.
     * @throws Error als er geen producten gevonden worden.
     */
    public async getAllProducts(): Promise<Product[]> {
        const connection: PoolConnection = await this.db.openConnection();

        try {
            const query: string = "SELECT * FROM product WHERE editions = 'standard'";
            const result: Product[] = await this.db.query<Product[]>(connection, query);

            if (result.length === 0) {
                throw new Error("Producten niet gevonden.");
            }
            return result;
        }
        finally {
            connection.release();
        }
    }

    /**
     * Haal alle product-edities op (standaard, collectors, premium).
     * @returns Een array met producten die behoren tot een van de edities.
     * @throws Error als er geen edities gevonden worden.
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

            if (result.length === 0) {
                throw new Error("Geen edities gevonden.");
            }

            return result;
        }
        finally {
            connection.release();
        }
    }
}
