import { Request, Response } from "express";
import { IProductService } from "@api/interfaces/IProductService";
import { ProductService } from "@api/services/ProductService";

/**
 * Controller voor het afhandelen van HTTP verzoeken van producten
 * Communiceert met de ProductService en stuurt een JSON terug.
 */
export class ProductController {
    private readonly _productService: IProductService = new ProductService();

    /**
     * Hulpfunctie. Voert een callback uit, stuurt het resultaat
     * als JSON terug en vangt fouten op, mits aanwezig.
     *
     * @typeParam T - Het type van het resultaat dat de callback teruggeeft.
     * @param res - De Express `Response` om het resultaat naar de client te sturen.
     * @param callback - Een functie die een `Promise<T>` teruggeeft.
     * @returns `void`, maar stuurt een JSON terug.
     */
    private async handleRequest<T>(res: Response, callback: () => Promise<T>): Promise<void> {
        try {
            const result: T = await callback();
            res.json(result);
        }
        catch (error) {
            res.status(404).json({ error: (error as Error).message });
        }
    }

    /**
     * Haalt een product op door middel van een ID uit de request parameters.
     *
     * @param req - De Express `Request`, met het productId in `params.id`.
     * @param res - De Express `Response` voor het terugsturen van het resultaat.
     */
    public async getProduct(req: Request, res: Response): Promise<void> {
        const id: number = parseInt(req.params.id);
        await this.handleRequest(res, () => this._productService.getProduct(id));
    }

    /**
     * Haalt alle beschikbare producten op.
     *
     * @param _req - De Express `Request`, wordt hier niet gebruikt.
     * @param res - De Express `Response` voor het terugsturen van de productenlijst.
     */
    public async getAllProducts(_req: Request, res: Response): Promise<void> {
        await this.handleRequest(res, () => this._productService.getAllProducts());
    }

    /**
     * Haalt alle edities van een product op basis van de naam van het product.
     *
     * @param req - De Express `Request`, met de productnaam in `params.name`.
     * @param res - De Express `Response` voor het terugsturen van de edities.
     */
    public async getProductEditions(req: Request, res: Response): Promise<void> {
        const name: string = req.params.name;
        await this.handleRequest(res, () => this._productService.getProductEditions(name));
    }
}
