import { showToast } from "./showToastUtils";

/**
 * Binde event listeners voor de knoppen die producten aan de winkelwagen of verlanglijst toevoegen.
 *
 * @param shadowRoot - Het ShadowRoot element waarin de knoppen worden gezocht. Als dit `null` is, gebeurt er niets.
 * @param updateSessionList - Functie die de sessie-update verzorgt voor de winkelwagen of verlanglijst.
 * De functie verwacht een lijsttype (cart of wishlist) en een product-id als argumenten.
 */
export type ListType = "cart" | "wishlist";

/**
 * Voeg event listeners toe aan de knoppen die de winkelwagen of verlanglijst bijwerken.
 * @param shadowRoot - Het ShadowRoot element waarin de knoppen voor 'cart' en 'wishlist' worden gezocht.
 * @param updateSessionList - De functie die de sessie bijwerkt voor de geselecteerde lijst (cart of wishlist) met de product-id.
 */
export function bindEventListeners(shadowRoot: ShadowRoot | null, updateSessionList: (type: ListType, id: number) => void): void {
    // Stoppen als shadowRoot niet aanwezig is
    if (!shadowRoot) return;

    // Zoek de knoppen voor producten die aan de winkelwagen worden toegevoegd (niet van de wishlist)
    const cartButtons: NodeListOf<Element> = shadowRoot.querySelectorAll("[data-product-id]:not([data-action='wishlist'])");

    // Voeg een event listener toe voor elke winkelwagen knop
    cartButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            // Haal het product-id op van de knop en update de sessie voor de winkelwagen
            const id: number = Number((btn as HTMLElement).getAttribute("data-product-id"));
            updateSessionList("cart", id);
            showToast(shadowRoot, "Added to cart!");
        });
    });

    // Zoek de knoppen voor producten die aan de verlanglijst worden toegevoegd
    const wishlistButtons: NodeListOf<Element> = shadowRoot.querySelectorAll("[data-product-id][data-action='wishlist']");

    // Voeg een event listener toe voor elke verlanglijst knop
    wishlistButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            // Haal het product-id op van de knop en update de sessie voor de verlanglijst
            const id: number = Number((btn as HTMLElement).getAttribute("data-product-id"));
            updateSessionList("wishlist", id);
            showToast(shadowRoot, "Added to wishlist!");
        });
    });
}
