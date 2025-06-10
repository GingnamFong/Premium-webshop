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

    const wishlistRaw = sessionStorage.getItem("wishlist");
    const wishlist = wishlistRaw ? JSON.parse(wishlistRaw) as { productId: number, quantity: number }[] : [];

    this._wishlistProducts = await Promise.all(
        wishlist.map(item => this._productService.getProduct(item.productId))
    );

    this.render();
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
}

window.customElements.define("webshop-page-wishlist", WishlistPageComponent);
