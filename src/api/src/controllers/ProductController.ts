import { Request, Response } from "express";
import { IProductService } from "@api/interfaces/IProductService";
import { ProductService } from "@api/services/ProductService";
import { Product } from "@shared/types";
import { ProductRepository } from "@api/repositories/ProductRepository";
import { DatabaseService } from "@api/services/DatabaseService";

const db: DatabaseService = DatabaseService.getInstance();
const productRepo: ProductRepository = new ProductRepository(db);
export class ProductController {
    private readonly _productService: IProductService = new ProductService(productRepo);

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

    public async getAllProducts(_req: Request, res: Response): Promise<void> {
        try {
            const products: Product[] = await this._productService.getAllProducts();
            res.json(products);
        }
        catch (error) {
            res.status(404).json({ error: (error as Error).message });
        }
    }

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
