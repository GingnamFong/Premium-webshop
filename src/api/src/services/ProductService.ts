import { IProductService } from "@api/interfaces/IProductService";
import { ProductRepository } from "@api/repositories/ProductRepository";
import { Product } from "@shared/types";
import { ErrorAPI } from "../errors/errorHandler";

/**
 * Service voor het ophalen van productgegevens.
 * Bevat methodes om individuele producten, alle producten en productedities op te halen.
 */
export class ProductService implements IProductService {
    /**
     * Maakt een nieuwe ProductService aan.
     * @param ProductRepo De repository die de database-operaties uitvoert.
     */
    public constructor(private readonly ProductRepo: ProductRepository) {}

    /**
     * Haalt een specifiek product op via het product-ID.
     * @param productId Het ID van het product dat opgehaald moet worden.
     * @returns Een Promise die een Product retourneert.
     * @throws {ErrorAPI} 500 - fout in het ophalen van het product.
     */
    public async getProduct(productId: number): Promise<Product> {
        try {
            return await this.ProductRepo.getProduct(productId);
        }
        catch (error) {
            console.error(error);
            throw new ErrorAPI(500, (error as Error).message);
        }
    }

    /**
     * Haalt alle producten op uit de database.
     * @returns Een Promise die een array van Product-objecten retourneert.
     * @throws {ErrorAPI} 500 - fout in het ophalen van de producten.
     */
    public async getAllProducts(): Promise<Product[]> {
        try {
            return await this.ProductRepo.getAllProducts();
        }
        catch (error) {
            console.error(error);
            throw new ErrorAPI(500, (error as Error).message);
        }
    }

    /**
     * Haalt alle productedities op.
     * @returns Een Promise die een array van Product-objecten met edities retourneert.
     * @throws {ErrorAPI} 500 - fout in het ophalen van de productedities.
     */
    public async getAllEditions(): Promise<Product[]> {
        try {
            return await this.ProductRepo.getProductEditions();
        }
        catch (error) {
            console.error(error);
            throw new ErrorAPI(500, (error as Error).message);
        }
    }
}
