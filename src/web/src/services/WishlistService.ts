import { WishlistProductsResponse } from "@shared/types";

/**
 * Serviceklasse vanuit de frontend voor het ophalen van wishlistgegevens via de API.
 */
export class WishlistService {
    /**
     * Haalt alle producten op die in de wenslijst van een gebruiker staan.
     *
     * @param userId - De ID van de gebruiker.
     * @returns Een Promise die een array teruggeeft met producten in de wenslijst
     *  met product_id, titel en prijs.
     */
    public async getUserWishlistProducts(userId: number): Promise<WishlistProductsResponse[]> {
        const response: Response = await fetch(`${VITE_API_URL}wishlist/${userId}`, {
            credentials: "include",
        });

        return await response.json() as WishlistProductsResponse[];
    }
}
