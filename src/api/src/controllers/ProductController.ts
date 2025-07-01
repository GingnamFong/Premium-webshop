import { Request, Response } from "express";
import { IProductService } from "@api/interfaces/IProductService";
import { ProductService } from "@api/services/ProductService";
import { Product } from "@shared/types";
import { ProductRepository } from "@api/repositories/ProductRepository";
import { DatabaseService } from "@api/services/DatabaseService";

const db: DatabaseService = DatabaseService.getInstance();
const productRepo: ProductRepository = new ProductRepository(db);

/**
 * Controller voor product-gerelateerde HTTP-aanvragen.
 */
export class ProductController {
    // Service laag voor product logica
    private readonly _productService: IProductService = new ProductService(productRepo);

    /**
     * Haalt één product op aan de hand van het product ID uit de route-parameters.
     * @param req - Express Request object met product ID in params
     * @param res - Express Response object om het product of een foutmelding terug te sturen
     * @returns status 200 - Een product is succesvol uit de database opgehaald.
     *          status 500 - Een product is niet succesvol uit de database opgehaald en geeft een error weer.
     */
    public async getProduct(req: Request, res: Response): Promise<void> {
        const id: number = parseInt(req.params.id);

        try {
            const product: Product = await this._productService.getProduct(id);
            res.status(200).json({
                message: "Product succesvol opgehaald.",
                Product: product,
            });
        }
        catch (error) {
            res.status(500).json({ error: (error as Error).message });
        }
    }

    /**
     * Haalt alle producten op.
     * @param req - Express Request object met product ID in params
     * @param res - Express Response object om de productenlijst of een foutmelding terug te sturen
     * @returns status 200 - Alle producten zijn succesvol uit de database opgehaald.
     *          status 500 - Alle producten zijn niet succesvol uit de database opgehaald en geeft een error weer.
     */
    public async getAllProducts(req: Request, res: Response): Promise<void> {
        const id: number = parseInt(req.params.id);
        try {
            const products: Product[] = await this._productService.getAllProducts(id);
            res.status(200).json({
                message: "Producten succesvol opgehaald.",
                Product: products,
            });
        }
        catch (error) {
            res.status(500).json({ error: (error as Error).message });
        }
    }

    /**
     * Haalt alle productedities op.
     * @param req - Express Request object met product ID in params
     * @param res - Express Response object om de productedities of een foutmelding terug te sturen
     * @returns status 200 - Een editie van een product is succesvol uit de database opgehaald.
     *          status 500 - Een editie van een product is niet succesvol uit de database opgehaald en geeft een error weer.
     */
    public async getProductEditions(req: Request, res: Response): Promise<void> {
        const id: number = parseInt(req.params.id);
        try {
            const editions: Product[] = await this._productService.getAllEditions(id);
            res.status(200).json({
                message: "Edities succesvol opgehaald.",
                Edities: editions,
            });
        }
        catch (error) {
            res.status(500).json({ error: (error as Error).message });
        }
    }
}
