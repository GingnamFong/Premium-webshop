import { html } from "@web/helpers/webComponents";
import { ProductService } from "@web/services/ProductService";
import { bootstrapSheetPromise } from "@web/components/BootstrapSheetLoader";
import { CartItem, Product } from "@shared/types";

import "@web/components/NavigationComponent";
import "@web/components/FooterComponent";

interface ShadowRootWithAdopted extends ShadowRoot {
    adoptedStyleSheets: CSSStyleSheet[];
}

class CartPageComponent extends HTMLElement {
    private _productService = new ProductService();
    private _cartItems: { product: Product; quantity: number }[] = [];

    public async connectedCallback(): Promise<void> {
        this.attachShadow({ mode: "open" });

        const root: ShadowRootWithAdopted = this.shadowRoot as ShadowRootWithAdopted;
        const sheet: CSSStyleSheet = await bootstrapSheetPromise;
        root.adoptedStyleSheets = [...root.adoptedStyleSheets, sheet];

        await this.loadCartProducts();

        this.render();
    }

    private async loadCartProducts(): Promise<void> {
        const cartRaw: string | null = sessionStorage.getItem("cart");
        const cart = cartRaw ? JSON.parse(cartRaw) : [];

        const products = await Promise.all(
            cart.map(async (item: CartItem) => {
                try {
                    return await this._productService.getProduct(item.productId);
                } catch {
                    return {
                        id: item.productId,
                        title: "Unknown Product",
                        price: 0,
                        cover: "",
                    };
                }
            })
        );

        this._cartItems = products.map((product, index) => ({
            product: {
                id: product.id ?? product.product_id,
                title: product.title,
                price: Number(product.price),
                cover: product.cover,
                edition: product.editions
            },
            quantity: cart[index].quantity,
        }));
    }

    private render(): void {
        if (!this.shadowRoot) return;

        const element: HTMLElement = html`
            <div>
                <webshop-navigation></webshop-navigation>
                ${this.renderCartHTML()}
                <webshop-footer></webshop-footer>             
            </div>        
        `;

        this.shadowRoot.innerHTML = "";
        this.shadowRoot.append(element);

        this.shadowRoot.querySelectorAll("select.quantity-select").forEach(select => {
            select.addEventListener("change", event => {
                const target: HTMLSelectElement = event.target as HTMLSelectElement;
                const productId: number = Number(target.dataset.productId);
                const newQuantity: number = Number(target.value);
                this.handleQuantityChange(productId, newQuantity);
            });
        });

        this.shadowRoot.querySelectorAll("button.btn-trash").forEach(button => {
            button.addEventListener("click", () => {
                const productId: number = Number((button as HTMLElement).dataset.productId);
                this.handleRemoveItem(productId);
            });
        });
    }

    private handleQuantityChange(productId: number, newQuantity: number): void {
        const itemIndex: number = this._cartItems.findIndex(item => item.product.id === productId);
        if (itemIndex !== -1) {
            this._cartItems[itemIndex].quantity = newQuantity;
            sessionStorage.setItem("cart", JSON.stringify(this._cartItems.map(({ product, quantity }) => ({ productId: product.id, quantity }))));
            this.render();
        }
    }

    private handleRemoveItem(productId: number): void {
        this._cartItems = this._cartItems.filter(item => item.product.id !== productId);
        sessionStorage.setItem("cart", JSON.stringify(this._cartItems.map(({ product, quantity }) => ({ productId: product.id, quantity }))));
        this.render();
    }

    private renderCartHTML(): string {
        const subtotal: number = this._cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
        return `
                <div class="d-flex flex-column">
                    <main class="flex-grow-1 bg-light">
                        <div class="container">
                            <div class="row">
                                <!-- Cart items (left) -->                             
                                <div class="col-md-8 bg-light py-5" style="padding-right: 40px">
                                    <nav class="mb-2">
                                        <small>
                                            <a href="/" class="text-black text-decoration-none me-2">Home</a>
                                            <span class="me-2">/</span>
                                            <a href="#" class="text-black text-decoration-none">Cart</a>
                                        </small>
                                    </nav>   
                                    <h2 class="mb-4">My shopping cart</h2>
                                    ${this._cartItems.length === 0
                                        ? "<p>Your cart is empty.</p>"
                                        : `
                                            <ul class="list-group">
                                                ${this._cartItems.map(({ product, quantity }) => `
                                                <li class="list-group-item p-3 mb-3 shadow-sm rounded-4 border-0 bg-white">
                                                    <div class="row align-items-center g-3">
                                                    
                                                    <!-- Spel afbeelding -->
                                                    <div class="col-auto">
                                                        <img src="${product.cover}" alt="${product.title}" class="rounded-3" style="width: 130px; height: 130px; object-fit: cover;">
                                                    </div>

                                                    <!-- Spelinformatie -->
                                                    <div class="col">
                                                        <h5 class="mb-1">${product.title}</h5>
                                                        <p class="mb-2 text-muted small">${product.edition} Edition</p>

                                                        <!-- Quantity & verwijderen -->
                                                        <div class="d-flex align-items-center">
                                                        <select class="form-select form-select-sm w-auto quantity-select me-3" data-product-id="${product.id}">
                                                            ${[...Array(10).keys()].map(i => `
                                                            <option value="${i + 1}" ${i + 1 === quantity ? "selected" : ""}>${i + 1}</option>
                                                            `).join("")}
                                                        </select>
                                                        <button class="btn btn-sm btn-outline-secondary btn-trash" data-product-id="${product.id}" title="Delete"><img style="width: 20px; height: 20px" src="/assets/img/icons/trash.svg"></button>
                                                        </div>
                                                    </div>

                                                    <!-- Prijzen -->
                                                    <div class="col-auto text-end">
                                                        <div class="text-muted small">€${product.price.toFixed(2)} / piece</div>
                                                        <div class="fw-bold fs-5">€${(product.price * quantity).toFixed(2)}</div>
                                                    </div>
                                                    
                                                    </div>
                                                </li>
                                                `).join("")}
                                            </ul>
                                        `}
                                </div>

                                <!-- Cost Summary (right) -->
                                <div class="col-md-4 bg-white p-5">
                                    <div class="position-sticky" style="top: 30px;">
                                        <h4 class="mb-4">Order Summary</h4>
                                        <div class="d-flex justify-content-between mb-2">
                                            <span>Subtotal</span><span>€${subtotal.toFixed(2)}</span>
                                        </div>
                                        <div class="d-flex justify-content-between mb-2">
                                            <span>Handling</span><span>€0.00</span>
                                        </div>
                                        <hr>
                                        <div class="d-flex justify-content-between fw-bold mb-4">
                                            <span>Total</span><span>€${subtotal.toFixed(2)}</span>
                                        </div>
                                        <button class="btn btn-dark w-100 mb-4">Proceed to Checkout</button>
                                        <p class="text-muted small">
                                            By proceeding, you agree to our Terms of Service and Refund Policy.
                                        </p>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </main>
                </div>        
        `;
    }
}

customElements.define("webshop-cart", CartPageComponent);
