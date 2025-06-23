/**
 * Zoekt naar producten op basis van de zoekterm en werkt de weergave van de producten bij.
 * De zoekfunctionaliteit reageert op invoer in het zoekveld en reset de zoekterm bij het klikken op de sluitknop.
 * @param shadowRoot - Het ShadowRoot element waarin de zoekfunctionaliteit en de producten worden weergegeven.
 * @param _getSearchTerms - Functie die de huidige zoekterm retourneert. (Wordt niet direct gebruikt in deze functie, maar kan nuttig zijn voor debugging of extensies)
 * @param setSearchTerms - Functie die de zoektermen bijwerkt in de applicatie.
 * @param renderProducts - Functie die de HTML voor de producten opnieuw rendert op basis van de zoektermen.
 * @param productClickListeners - Functie die event listeners toevoegt aan de producten, zodat ze klikbaar zijn.
 * @param addToWishlist - Functie die de knoppen voor het toevoegen van producten aan de verlanglijst bindt.
 */
export function searchFunctionality(
    shadowRoot: ShadowRoot,
    _getSearchTerms: () => string,
    setSearchTerms: (terms: string) => void,
    renderProducts: () => string,
    productClickListeners: () => void,
    addToWishlist: (shadowRoot: ShadowRoot) => void
): void {
    const productListElement: Element = shadowRoot.querySelector("#product-list")!;
    const searchInputElement: HTMLInputElement = shadowRoot.querySelector(".search-game-function") as HTMLInputElement;
    const searchButtonElement: HTMLButtonElement = shadowRoot.querySelector(".search-close-function") as HTMLButtonElement;

    // Event listener voor het bijwerken van de zoekresultaten tijdens het typen
    searchInputElement.addEventListener("input", (e: Event) => {
        const value: string = (e.target as HTMLInputElement).value.toLowerCase();
        setSearchTerms(value);
        productListElement.innerHTML = renderProducts();
        productClickListeners();
        addToWishlist(shadowRoot);
    });

    // Event listener voor het resetten van de zoekterm en het herladen van de producten
    searchButtonElement.addEventListener("click", () => {
        setSearchTerms("");
        searchInputElement.value = "";
        productListElement.innerHTML = renderProducts();
        productClickListeners();
        addToWishlist(shadowRoot);
    });
}
