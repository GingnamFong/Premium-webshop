import "@web/components/NavigationComponent";
import "@web/components/WelcomeComponent";
import "@web/components/FooterComponent";
import { ProductService } from "@web/services/ProductService";
import { Product } from "@shared/types";

import { html } from "@web/helpers/webComponents";
import { bootstrapSheetPromise } from "@web/components/BootstrapSheetLoader";

interface ShadowRootWithAdopted extends ShadowRoot {
    adoptedStyleSheets: CSSStyleSheet[];
}

class WishlistPageComponent extends HTMLElement {
    private _productService = new ProductService();
    private _wishlistProducts: Product[] = [];

    public async connectedCallback(): Promise<void> {
        this.attachShadow({ mode: "open" });

        const root: ShadowRootWithAdopted = this.shadowRoot as ShadowRootWithAdopted;
        const sheet: CSSStyleSheet = await bootstrapSheetPromise;
        root.adoptedStyleSheets = [...root.adoptedStyleSheets, sheet];

        const wishlistRaw: string | null = sessionStorage.getItem("wishlist");
        const wishlist: { productId: number; quantity: number }[] = wishlistRaw ? JSON.parse(wishlistRaw) as { productId: number; quantity: number }[] : [];

        this._wishlistProducts = await Promise.all(
            wishlist.map(item => this._productService.getProduct(item.productId))
        );

        this.render();
        this.AddToCart();
        this.RemoveFromWishlist();
    }

    private render(): void {
        if (!this.shadowRoot) return;

        const element: HTMLElement = html`
        <div>
            <webshop-navigation></webshop-navigation>

            <main class="container py-5">
                <nav class="mb-2">
                    <small>
                        <a href="/" class="text-black text-decoration-none me-2">Home</a>
                        <span class="me-2">/</span>
                        <a href="#" class="text-black text-decoration-none">Wishlist</a>
                    </small>
                </nav>                
                <h2 class="mb-4">My wishlist</h2>
                <div class="row g-4">
                    ${
                        this._wishlistProducts.length === 0
                            ? "<p>Your wishlist is empty.</p>"
                            : this._wishlistProducts.map(product => `
                                <div class="col-md-4 mb-4">
                                    <div class="wishlist-card shadow-sm rounded-4 p-3 h-100 bg-white d-flex flex-column">
                                        <a href="/product.html?id=${product.product_id}" class="text-decoration-none text-dark">
                                        <img src="${product.banner}" alt="${product.title}" class="wishlist-img rounded-3" style="height: 180px; width: 100%; object-fit: cover;">

                                        <div class="py-4">
                                            <h5 class="mb-1">${product.title}</h5>
                                            <p class="mb-2 text-muted small">${product.editions} Edition</p>
                                            <div class="fw-bold fs-5">€${Number(product.price).toFixed(2).replace(".", ",")}</div>
                                        </div>
                                        </a>

                                        <div class="mt-auto d-flex gap-2 align-items-stretch">
                                        <button class="btn btn-dark flex-grow-1 rounded-3" data-product-id="${product.product_id}">
                                            Add to Cart
                                        </button>
                                        <button class="btn btn-outline-secondary d-flex align-items-center justify-content-center rounded-3" style="width: 42px; height: 42px;" data-product-id="${product.product_id}" data-action="remove" title="Remove from Wishlist">
                                            <img src="/assets/img/icons/trash.svg" style="width: 20px; height: 20px">
                                        </button>
                                        </div>
                                    </div>
                                </div>
                                `).join("")
                    }
                </div>
            </main>

            <webshop-footer></webshop-footer>
            <div id="toast" style="
                position: fixed;
                top: 20px;
                left: 50%;
                transform: translateX(-50%);
                background-color: #ffffff;
                color: #212529;
                padding: 12px 20px;
                border-radius: 8px;
                border: 1px solid #212529;
                box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
                opacity: 0;
                transition: opacity 0.3s ease-in-out;
                z-index: 9999;
                pointer-events: none;
            ">
                Added to cart!
            </div>            
        </div>
    `;

        this.shadowRoot.firstChild?.remove();
        this.shadowRoot.append(element);
    }

    private AddToCart(): void {
        if (!this.shadowRoot) return;

        const buttons: NodeListOf<Element> = this.shadowRoot.querySelectorAll("[data-product-id]");

        buttons.forEach(button => {
            button.addEventListener("click", () => {
                const productId: string | null = (button as HTMLElement).getAttribute("data-product-id");
                if (!productId) return;

                // Load existing cart from sessionStorage
                const cartRaw: string | null = sessionStorage.getItem("cart");
                const cart: { productId: number; quantity: number }[] = cartRaw ? JSON.parse(cartRaw) as { productId: number; quantity: number }[] : [];

                const existingItem: { productId: number; quantity: number } | undefined = cart.find(item => item.productId === Number(productId));
                if (existingItem) {
                    existingItem.quantity += 1;
                }
                else {
                    cart.push({ productId: Number(productId), quantity: 1 });
                }

                sessionStorage.setItem("cart", JSON.stringify(cart));
                this.showToast("Added to wishlist!");
                console.log(`Product ${productId} added to cart`, cart);
            });
        });
    }

    private showToast(message: string): void {
        if (!this.shadowRoot) return;

        const toast: HTMLElement | null = this.shadowRoot.querySelector("#toast");
        if (!toast) return;

        toast.textContent = message;
        toast.style.opacity = "1";

        setTimeout(() => {
            toast.style.opacity = "0";
        }, 3000);
    }

    private RemoveFromWishlist(): void {
        if (!this.shadowRoot) return;

        const removeButtons: NodeListOf<Element> = this.shadowRoot.querySelectorAll("[data-product-id][data-action='remove']");

        removeButtons.forEach(button => {
            button.addEventListener("click", () => {
                const productIdStr: string | null = (button as HTMLElement).getAttribute("data-product-id");
                if (!productIdStr) return;

                const productId: number = Number(productIdStr);

                // Haal de huidige wishlist op
                const wishlistRaw: string | null = sessionStorage.getItem("wishlist");
                const wishlist: { productId: number; quantity: number }[] = wishlistRaw ? JSON.parse(wishlistRaw) as { productId: number; quantity: number }[] : [];

                // Verwijder het item
                const updatedWishlist: { productId: number; quantity: number }[] = wishlist.filter(item => item.productId !== productId);
                sessionStorage.setItem("wishlist", JSON.stringify(updatedWishlist));

                // Werk de UI bij
                this._wishlistProducts = this._wishlistProducts.filter(p => p.product_id !== productId);
                this.render();
                this.AddToCart();
                this.showToast("Removed from wishlist!");
                this.RemoveFromWishlist();
            });
        });
    }
}

window.customElements.define("webshop-page-wishlist", WishlistPageComponent);
