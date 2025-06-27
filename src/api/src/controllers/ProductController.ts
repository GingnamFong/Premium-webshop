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
     */
    public async getProduct(req: Request, res: Response): Promise<void> {
        const id: number = parseInt(req.params.id);

        try {
            const product: Product = await this._productService.getProduct(id);
            res.json(product);
        }
        catch (error) {
            res.status(404).json({ error: (error as Error).message });
        }
    }

    /**
     * Haalt alle producten op.
     * @param _req - Express Request object (niet gebruikt hier)
     * @param res - Express Response object om de productenlijst of een foutmelding terug te sturen
     */
    public async getAllProducts(_req: Request, res: Response): Promise<void> {
        try {
            const products: Product[] = await this._productService.getAllProducts();
            res.json(products);
        }
        catch (error) {
            res.status(404).json({ error: (error as Error).message });
        }
    }

    /**
     * Haalt alle productedities op.
     * @param _req - Express Request object (niet gebruikt hier)
     * @param res - Express Response object om de productedities of een foutmelding terug te sturen
     */
    public async getProductEditions(_req: Request, res: Response): Promise<void> {
        try {
            const editions: Product[] = await this._productService.getAllEditions();
            res.json(editions);
        }
        catch (error) {
            res.status(404).json({ error: (error as Error).message });
        }
    }
}
