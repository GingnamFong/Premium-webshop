import "@web/components/NavigationComponent";
import "@web/components/WelcomeComponent";
import "@web/components/FooterComponent";
import { ProductService } from "@web/services/ProductService";
import { Product } from "@shared/types";

import { html } from "@web/helpers/webComponents";
class WishlistPageComponent extends HTMLElement {
    private _productService = new ProductService();
    private _wishlistProducts: Product[] = [];
    public async connectedCallback(): Promise<void> {
        this.attachShadow({ mode: "open" });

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
                <h1 class="mb-4">My Wishlist</h1>
                <div class="row g-4">
                    ${
                        this._wishlistProducts.length === 0
                            ? "<p>Your wishlist is empty.</p>"
                            : this._wishlistProducts.map(product => `
                                <div class="col-md-4">
                                    <div class="card h-100 shadow-sm">
                                        <img src="${product.banner}" class="card-img-top" alt="${product.title}">
                                        <div class="card-body">
                                            <h5 class="card-title">${product.title}</h5>
                                            <p class="card-text">€${Number(product.price).toFixed(2)}</p>
                                            <a href="/product.html?id=${product.product_id}" class="btn btn-primary">View Product</a>
                                            <button class="btn btn-light me-2" style="width: 150px" data-product-id="${product.product_id}" data-action="cart">Add to Cart</button>
                                            <button class="btn btn-danger mt-2" data-product-id="${product.product_id}" data-action="remove">Verwijderen</button>
                                        </div>
                                    </div>
                                </div>
                            `).join("")
                    }
                </div>
            </main>

            <webshop-footer></webshop-footer>
        </div>
    `;

        this.shadowRoot.firstChild?.remove();
        this.shadowRoot.append(element);
    }

    private AddToCart(): void {
        if (!this.shadowRoot) return;

        const buttons: NodeListOf<Element> = this.shadowRoot.querySelectorAll("[data-product-id][data-action='cart']");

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
                console.log(`Product ${productId} added to cart`, cart);
            });
        });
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
                this.RemoveFromWishlist();
            });
        });
    }
}

window.customElements.define("webshop-page-wishlist", WishlistPageComponent);
