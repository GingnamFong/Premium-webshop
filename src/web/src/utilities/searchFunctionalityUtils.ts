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

    searchInputElement.addEventListener("input", (e: Event) => {
        const value: string = (e.target as HTMLInputElement).value.toLowerCase();
        setSearchTerms(value);
        productListElement.innerHTML = renderProducts();
        productClickListeners();
        addToWishlist(shadowRoot);
    });

    searchButtonElement.addEventListener("click", () => {
        setSearchTerms("");
        searchInputElement.value = "";
        productListElement.innerHTML = renderProducts();
        productClickListeners();
        addToWishlist(shadowRoot);
    });
}
