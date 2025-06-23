import { showToast } from "./showToastUtils";

/**
 * Voeg een product toe aan de verlanglijst wanneer de gebruiker op de 'wishlist' knop klikt.
 * @param shadowRoot - Het ShadowRoot element waarin de knoppen worden gezocht.
 * Als dit `null` is, gebeurt er niets.
 */
export function AddToWishlist(shadowRoot: ShadowRoot | null): void {
    // Als shadowRoot niet aanwezig is, stoppen we de uitvoering.
    if (!shadowRoot) return;

    // Zoek alle knoppen met een 'data-product-id' en 'data-action="wishlist"'
    const buttons: NodeListOf<Element> = shadowRoot.querySelectorAll("[data-product-id][data-action='wishlist']");

    // Voeg een event listener toe voor elke knop
    buttons.forEach(button => {
        button.addEventListener("click", event => {
            // Stop de propagation van het event om ongewenste bubbels te voorkomen
            event.stopPropagation();

            // Haal het productId op uit de knop
            const productId: string | null = (button as HTMLElement).getAttribute("data-product-id");

            // Als er geen productId is, doe dan niets
            if (!productId) return;

            // Haal de huidige verlanglijst op uit sessionStorage, of initialiseer een lege lijst
            const wishlistRaw: string | null = sessionStorage.getItem("wishlist");
            const wishlist: { productId: number; quantity: number }[] = wishlistRaw
                ? JSON.parse(wishlistRaw) as { productId: number; quantity: number }[]
                : [];

            // Zoek of het product al in de verlanglijst staat
            const existingItem: { productId: number; quantity: number } | undefined = wishlist.find(item => item.productId === Number(productId));

            // Als het product al in de lijst staat, verhoog de hoeveelheid niet
            if (existingItem) {
                existingItem.quantity += 0;
            }
            // Als het product nog niet in de lijst staat, voeg het toe
            else {
                wishlist.push({ productId: Number(productId), quantity: 1 });
            }

            // Sla de bijgewerkte verlanglijst op in sessionStorage
            sessionStorage.setItem("wishlist", JSON.stringify(wishlist));

            // Toon een toastmelding dat het product aan de verlanglijst is toegevoegd
            showToast(shadowRoot, "Added to wishlist!");
        });
    });
}
