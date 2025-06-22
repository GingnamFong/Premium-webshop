import { Product } from "@shared/types";
import { DatabaseService } from "@api/services/DatabaseService";
import { PoolConnection } from "mysql2/promise";

export class ProductRepository {
    public constructor(private readonly db: DatabaseService) {}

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
