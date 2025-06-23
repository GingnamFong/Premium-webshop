import { Request, Response } from "express";
import { WishlistService } from "@api/services/WishlistService";
import { DatabaseService } from "@api/services/DatabaseService";
import { WishlistRepository } from "@api/repositories/WishlistRepository";

/**
 * Type definitie voor een product in de wishlist.
 */
type WishlistProduct = {
    product_id: number;
    title: string;
    price: number;
};

/**
 * Controller voor wishlist-gerelateerde HTTP-aanvragen.
 */
export class WishlistController {
    private readonly _wishlistService: WishlistService;

    /**
     * Constructor voor WishlistController.
     * Optioneel kan een eigen WishlistService worden meegegeven voor testdoeleinden of andere configuraties.
     * Zonder parameter wordt standaard een nieuwe WishlistService aangemaakt met de singleton DatabaseService.
     * @param wishlistService - optionele WishlistService instantie
     */
    public constructor(wishlistService?: WishlistService) {
        if (wishlistService) {
            this._wishlistService = wishlistService;
        }
        else {
            const db: DatabaseService = DatabaseService.getInstance();
            const wishlistRepo: WishlistRepository = new WishlistRepository(db);
            this._wishlistService = new WishlistService(wishlistRepo);
        }
    }

    /**
     * Voegt een product toe aan de wishlist van een gebruiker.
     * Gebruiker- en product-ID worden uit de URL-parameters gehaald.
     * Stuurt een succesbericht terug bij toevoegen, of een foutmelding bij problemen.
     * @param req - Express Request object met userId en productId in params
     * @param res - Express Response object om resultaat of foutmelding terug te sturen
     */
    public async addProductToWishlist(req: Request, res: Response): Promise<void> {
        const userId: number = parseInt(req.params.userId);
        const productId: number = parseInt(req.params.productId);

        try {
            await this._wishlistService.addProductToWishlist(userId, productId);
            res.status(201).json({ message: "Product succesvol toegevoegd aan wishlist." });
        }
        catch (error: unknown) {
            if (error instanceof Error) {
                res.status(400).json({ error: error.message });
            }
            else {
                res.status(500).json({ error: "Onbekende fout opgetreden." });
            }
        }
    }

    /**
     * Haalt de producten op die in de wishlist van een gebruiker staan.
     * User ID wordt uit de URL-parameters gehaald.
     * Stuurt een lijst van producten terug of een foutmelding indien niet gevonden.
     * @param req - Express Request object met user ID in params
     * @param res - Express Response object om productenlijst of foutmelding terug te sturen
     */
    public async getUserWishlistProducts(req: Request, res: Response): Promise<void> {
        const id: number = parseInt(req.params.id);

        try {
            const wishlistProducts: WishlistProduct[] =
                await this._wishlistService.getUserWishlistProducts(id);
            res.json(wishlistProducts);
        }
        catch (error: unknown) {
            if (error instanceof Error) {
                const errorMessage: string = error.message;
                res.status(404).json({ error: errorMessage });
            }
            else {
                res.status(500).json({ error: "Onbekende fout opgetreden." });
            }
        }
    }
}
