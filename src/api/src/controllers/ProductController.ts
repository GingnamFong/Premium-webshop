import { Request, Response } from "express";
import { IProductService } from "@api/interfaces/IProductService";
import { ProductService } from "@api/services/ProductService";
import { Product } from "@shared/types";

export class ProductController {
    private readonly _productService: IProductService = new ProductService();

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

    public async getAllProducts(req: Request, res: Response): Promise<void> {
        try {
            const products: Product[] = await this._productService.getAllProducts();
            res.json(products);
        }
        catch (error) {
            res.status(404).json({ error: (error as Error).message });
        }
    }
}
