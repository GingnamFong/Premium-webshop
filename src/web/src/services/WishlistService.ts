import { WishlistProductsResponse } from "@shared/types";

/**
 * Serviceklasse vanuit de frontend voor het ophalen van wishlistgegevens via de API.
 */
export class WishlistService {
    /**
     * Haal de producten op die aan de gebruikers-wishlist zijn toegevoegd.
     * @param userId - Het ID van de gebruiker waarvoor de wishlist opgehaald moet worden.
     * @returns Een Promise die resolveert naar een lijst van producten in de wishlist,
     * waarbij elk product een ID, titel en prijs heeft.
     * @throws Een fout als de wishlist niet kan worden opgehaald.
     */
    public async getUserWishlistProducts(userId: number): Promise<{ product_id: number; title: string; price: number }[]> {
        try {
            const response: Response = await fetch(`${VITE_API_URL}wishlist/${userId}`, {
                credentials: "include", // Stuur sessie-informatie mee
            });

            if (!response.ok) {
                throw new Error("Unable to fetch wishlist.");
            }

            return await response.json() as { product_id: number; title: string; price: number }[];
        }
        catch (error) {
            console.error("Failed to load wishlist products:", error);
            throw error;
        }
    }
}
