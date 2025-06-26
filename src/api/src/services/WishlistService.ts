import { WishlistRepository } from "@api/repositories/WishlistRepository";
import { WishlistProduct } from "@shared/types";
import { errorHandler } from "../errors/errorHandler";

/**
 * Service voor het beheren van de wishlist van gebruikers.
 * Verzorgt het ophalen en toevoegen van producten aan de wishlist.
 */
export class WishlistService {
    /**
     * Maakt een nieuwe WishlistService aan.
     * @param wishlistRepo De repository die databasebewerkingen voor de wishlist uitvoert.
     */
    public constructor(private readonly wishlistRepo: WishlistRepository) {}

    /**
     * Haalt de producten op die in de wishlist van een gebruiker staan.
     * @param userId Het ID van de gebruiker waarvan de wishlist opgehaald wordt.
     * @returns Een Promise die een array van WishlistProduct-objecten retourneert.
     * @throws errorHandler Wanneer het ophalen van de wishlistproducten mislukt.
     */
    public async getUserWishlistProducts(userId: number): Promise<WishlistProduct[]> {
        try {
            return await this.wishlistRepo.getWishlistProducts(userId);
        }
        catch (error) {
            throw new errorHandler(500, (error as Error).message);
        }
    }

    /**
     * Voegt een product toe aan de wishlist van een gebruiker.
     * @param userId Het ID van de gebruiker waarvoor het product wordt toegevoegd.
     * @param productId Het ID van het product dat toegevoegd wordt.
     * @returns Een Promise die voltooit zodra het product is toegevoegd.
     * @throws errorHandler Wanneer het toevoegen van het product mislukt.
     */
    public async addProductToWishlist(userId: number, productId: number): Promise<void> {
        try {
            await this.wishlistRepo.addProductToWishlist(userId, productId);
        }
        catch (error) {
            throw new errorHandler(500, (error as Error).message);
        }
    }
}
