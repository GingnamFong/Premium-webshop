import { Product } from "@shared/types";

/**
 * Serviceklasse vanuit de frontend voor het ophalen van productgegevens via de API.
 */
export class ProductService {
    /**
     * Haalt een product op met zijn productId.
     * Geeft een JSON terug met de product informatie.
     *
     * @param productId - Het unieke ID van het product.
     * @returns Een `Promise` met een `Product` object.
     *
     * @example
     * const productService = new ProductService();
     * const product = this.productService.getProduct(1)
     */
    public async getProduct(productId: number): Promise<Product> {
        const response: Response = await fetch(`${VITE_API_URL}product/${productId}`, {
            credentials: "include",
        });

        return await response.json() as Product;
    }

    /**
     * Haalt alle beschikbare producten op
     * Geeft een JSON terug met de product informatie.
     *
     * @returns Een `Promise` met een array van `Product` objecten.
     */
    public async getAllProducts(): Promise<Product[]> {
        const response: Response = await fetch(`${VITE_API_URL}products`, {
            credentials: "include",
        });

        return await response.json() as Product[];
    }

    /**
     * Haalt alle edities op van een product op basis van de naam.
     *
     * @param productName - De naam van het product waarvoor edities worden opgehaald.
     * @returns Een `Promise` die een array van `Product` objecten geeft.
     */
    public async getProductEditions(productName: string): Promise<Product[]> {
        const response: Response = await fetch(`${VITE_API_URL}editions/${productName}`, {
            credentials: "include",
        });

        return await response.json() as Product[];
    }
}
