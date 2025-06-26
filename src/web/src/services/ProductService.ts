import { Product } from "@shared/types";
import { BaseService } from "./BaseService";

/**
 * ProductService is een klasse die verantwoordelijk is voor het communiceren met de API om productgegevens op te halen.
 * Het biedt methoden voor het ophalen van een enkel product, alle producten en product-edities.
 */
export class ProductService {
    /**
     * Haal een specifiek product op via de API.
     * @param productId Het ID van het product.
     * @returns Een Promise die resolveert naar een enkel product.
     */
    public async getProduct(productId: number): Promise<Product> {
        const response: Response = await fetch(`${VITE_API_URL}product/${productId}`, {
            credentials: "include", // Stuur sessie-informatie mee
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch product with ID ${productId}`);
        }

        return await response.json() as Product;
    }

    /**
     * Haal alle producten op via de API.
     * @returns Een Promise die resolveert naar een lijst van producten.
     */
    public async getAllProducts(): Promise<Product[]> {
        const response: Response = await fetch(`${VITE_API_URL}products`, {
            credentials: "include", // Stuur sessie-informatie mee
        });

        if (!response.ok) {
            throw new Error("Failed to fetch all products");
        }

        return await response.json() as Product[];
    }

    /**
     * Haal edities van een specifiek product op via de API.
     * @param productName De naam van het product waarvan de edities moeten worden opgehaald.
     * @returns Een Promise die resolveert naar een lijst van product-edities.
     */
    public async getProductEditions(productName: string): Promise<Product[]> {
        const response: Response = await fetch(`${VITE_API_URL}editions/${productName}`, {
            credentials: "include", // Stuur sessie-informatie mee
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch editions for product ${productName}`);
        }

        return await response.json() as Product[];
    }
}
