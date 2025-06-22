import { Product } from "@shared/types";

/**
 * Serviceklasse vanuit de frontend voor het ophalen van productgegevens via de API.
 */
export class ProductService {
    /**
     * Helper om JSON op te halen met de API URL.
     *
     * @param url - De API endpoint URL.
     * @returns Een Promise die het JSON van type T bevat.
     * @throws Error wanneer de respons niet OK is.
     */
    private async fetchJSON<T>(url: string): Promise<T> {
        const response: Response = await fetch(url, { credentials: "include" });
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        return await response.json() as T;
    }

    /**
     * Haalt een product op met zijn productId.
     *
     * @param productId - Het unieke ID van het product.
     * @returns Een `Promise` met een `Product` object.
     *
     * @example
     * const productService = new ProductService();
     * const product = this.productService.getProduct(1)
     */
    public async getProduct(productId: number): Promise<Product> {
        return this.fetchJSON<Product>(`${VITE_API_URL}product/${productId}`);
    }

    /**
     * Haalt alle beschikbare producten op
     *
     * @returns Een `Promise` met een array van `Product` objecten.
     */
    public async getAllProducts(): Promise<Product[]> {
        return this.fetchJSON<Product[]>(`${VITE_API_URL}products`);
    }

    /**
     * Haalt alle edities op van een product op basis van de naam.
     *
     * @param productName - De naam van het product waarvoor edities worden opgehaald.
     * @returns Een `Promise` die een array van `Product` objecten geeft.
     */
    public async getProductEditions(productName: string): Promise<Product[]> {
        return this.fetchJSON<Product[]>(`${VITE_API_URL}editions/${productName}`);
    }
}
