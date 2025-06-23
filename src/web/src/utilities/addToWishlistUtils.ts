import { showToast } from "./showToastUtils";

export function AddToWishlist(shadowRoot: ShadowRoot | null): void {
    if (!shadowRoot) return;

    const buttons: NodeListOf<Element> = shadowRoot.querySelectorAll("[data-product-id][data-action='wishlist']");

    buttons.forEach(button => {
        button.addEventListener("click", event => {
            event.stopPropagation();

            const productId: string | null = (button as HTMLElement).getAttribute("data-product-id");
            if (!productId) return;

            const wishlistRaw: string | null = sessionStorage.getItem("wishlist");
            const wishlist: { productId: number; quantity: number }[] = wishlistRaw ? JSON.parse(wishlistRaw) as { productId: number; quantity: number }[] : [];

            const existingItem: { productId: number; quantity: number } | undefined = wishlist.find(item => item.productId === Number(productId));
            if (existingItem) {
                existingItem.quantity += 0;
            }
            else {
                wishlist.push({ productId: Number(productId), quantity: 1 });
            }

            sessionStorage.setItem("wishlist", JSON.stringify(wishlist));
            showToast(shadowRoot, "Added to wishlist!");
        });
    });
}
