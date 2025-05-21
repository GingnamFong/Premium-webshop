import { Product } from "@shared/types";

export class ProductService {
    public async getProduct(productId: number): Promise<Product> {
        const response: Response = await fetch(`${VITE_API_URL}product/${productId}`, {
            credentials: "include",
        });

        return await response.json() as Product;
    }

    public async getAllProducts(): Promise<Product[]> {
        const response: Response = await fetch(`${VITE_API_URL}products`, {
            credentials: "include",
        });

        return await response.json() as Product[];
    }
}
