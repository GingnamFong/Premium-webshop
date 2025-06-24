import { IProductService } from "@api/interfaces/IProductService";
import { Product } from "@shared/types";
import { DatabaseService } from "@api/services/DatabaseService";
import { PoolConnection } from "mysql2/promise";

/**
  * Service voor het ophalen van productdata vanuit de database.
  */
export class ProductService implements IProductService {
    private _dbService: DatabaseService = new DatabaseService();

    /**
     * Algemene helper voor het uitvoeren van een database-query met resource cleanup.
     *
     * @param query - SQL querystring
     * @param params - Parameters voor de query
     * @returns Resultaat van het opgehaalde type
     */
    private async executeQuery<T>(query: string, params?: unknown): Promise<T> {
        const connection: PoolConnection = await this._dbService.openConnection();

        try {
            return await this._dbService.query<T>(connection, query, params);
        }
        finally {
            connection.release();
        }
    }

    /**
     * Haalt een product op door middel van een product ID.
     *
     * @param productId - ID van het product
     * @returns Een `Product` object, mits gevonden
     */
    public async getProduct(productId: number): Promise<Product> {
        const query: string = "SELECT * FROM product WHERE product_id = ?";
        const result: Product[] = await this.executeQuery<Product[]>(query, productId);

        if (result.length === 0) {
            throw new Error(`Geen product gevonden met ID ${productId}.`);
        }

        return result[0];
    }

    /**
     * Haalt alle standaard producten op.
     *
     * @returns Een lijst van producten van editie standaard en premium
     */
    public async getAllProducts(): Promise<Product[]> {
        const query: string = "SELECT * FROM product WHERE editions = 'standard'";
        const result: Product[] = await this.executeQuery<Product[]>(query);

        if (result.length === 0) {
            throw new Error("Geen standaard producten gevonden.");
        }

        return result;
    }

    /**
     * Haalt alle edities op van een product met een specifieke naam.
     *
     * @param productName - De naam van het product
     * @returns Een lijst van producten met verschillende edities
     */
    public async getProductEditions(productName: string): Promise<Product[]> {
        const query: string = `
            SELECT * 
            FROM product 
            WHERE title = ? 
            AND editions IN ('standard', 'collectors', 'premium')
        `;
        const result: Product[] = await this.executeQuery<Product[]>(query, productName);

        if (result.length === 0) {
            throw new Error(`Geen edities gevonden voor "${productName}".`);
        }

        return result;
    }
}
