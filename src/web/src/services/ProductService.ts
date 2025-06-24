import { Product } from "@shared/types";
import { BaseService } from "./BaseService";

/**
 * Serviceklasse vanuit de frontend voor het ophalen van productgegevens via de API.
 * Extends {@link BaseService} om herbruikbare logica te gebruiken.
 */
export class ProductService extends BaseService {
    /**
     * Haalt een product op met zijn productId.
     *
     * @param productId - Het unieke ID van het product.
     * @returns Een `Promise` met een `Product` object.
     *
     * @throws {Error} Als het verzoek mislukt of de server een foutstatus geeft.
     *
     * @example
     * const productService = new ProductService();
     * const product = this.productService.getProduct(1)
     */
    public async getProduct(productId: number): Promise<Product> {
        return this.handleRequest<Product>(`${VITE_API_URL}product/${productId}`);
    }

    /**
     * Haalt alle beschikbare producten op
     *
     * @returns Een `Promise` met een array van `Product` objecten.
     *
     * @throws {Error} Als het verzoek mislukt of de server een foutstatus geeft.
     */
    public async getAllProducts(): Promise<Product[]> {
        return this.handleRequest<Product[]>(`${VITE_API_URL}products`);
    }

    /**
     * Haalt alle edities op van een product op basis van de naam.
     *
     * @param productName - De naam van het product waarvoor edities worden opgehaald.
     * @returns Een `Promise` die een array van `Product` objecten geeft.
     *
     * @throws {Error} Als het verzoek mislukt of de server een foutstatus geeft.
     */
    public async getProductEditions(productName: string): Promise<Product[]> {
        return this.handleRequest<Product[]>(`${VITE_API_URL}editions/${productName}`);
    }
}
