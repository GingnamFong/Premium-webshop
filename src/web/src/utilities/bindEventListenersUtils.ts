import { showToast } from "./showToastUtils";

export type ListType = "cart" | "wishlist";

export function bindEventListeners(shadowRoot: ShadowRoot | null, updateSessionList: (type: ListType, id: number) => void): void {
    if (!shadowRoot) return;

    const cartButtons: NodeListOf<Element> = shadowRoot.querySelectorAll("[data-product-id]:not([data-action='wishlist'])");
    cartButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            const id: number = Number((btn as HTMLElement).getAttribute("data-product-id"));
            updateSessionList("cart", id);
            showToast(shadowRoot, "Added to cart!");
        });
    });

    const wishlistButtons: NodeListOf<Element> = shadowRoot.querySelectorAll("[data-product-id][data-action='wishlist']");
    wishlistButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            const id: number = Number((btn as HTMLElement).getAttribute("data-product-id"));
            updateSessionList("wishlist", id);
            showToast(shadowRoot, "Added to wishlist!");
        });
    });
}
