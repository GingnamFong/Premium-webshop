import { html } from "@web/helpers/webComponents";
import { Product, ProductService } from "@web/services/ProductService";

class CartPageComponent extends HTMLElement {
    private _productService = new ProductService();
    private _cartItems: { product: Product; quantity: number }[] = [];

    public async connectedCallback(): Promise<void> {
        this.attachShadow({ mode: "open" });
        await this.loadCartProducts();
        this.render();
    }

    private async loadCartProducts(): Promise<void> {
        const cartRaw: string | null = sessionStorage.getItem("cart");
        const cart: { productId: number; quantity: number }[] = cartRaw
            ? (JSON.parse(cartRaw) as { productId: number; quantity: number }[])
            : [];

        const products = await Promise.all(
            cart.map(async item => {
                try {
                    const product = await this._productService.getProduct(item.productId);
                    console.log("Fetched product from DB:", product);
                    return product;
                }
                catch (error) {
                    console.error(`Failed to fetch product ID ${item.productId}:`, error);
                    return {
                        id: item.productId,
                        title: "Unknown Product",
                        price: 0,
                    };
                }
            })
        );

        this._cartItems = products.map((product, index) => ({
            product: {
                ...product,
                price: Number(product.price),
            },
            quantity: cart[index].quantity,
        }));
    }

    private render(): void {
        if (!this.shadowRoot) {
            return;
        }

        const container: HTMLDivElement = document.createElement("div");
        container.className = "container py-5";

        if (this._cartItems.length === 0) {
            container.innerHTML = "<h1 class=\"mb-4\">Your Cart</h1><p>Your cart is empty.</p>";
        }
        else {
            container.innerHTML = `
            <h1 class="mb-4">Your Cart</h1>
            <ul class="list-group mb-4">
                ${this._cartItems
                .map(
                    ({ product, quantity }) => `
                            <li class="list-group-item d-flex justify-content-between align-items-center" data-product-id="${product.id}">
                                <div>
                                    <strong>${product.title}</strong><br />
                                    €${product.price.toFixed(2)} x 
                                    <select class="quantity-select" data-product-id="${product.id}">
                                        ${[...Array(10).keys()]
                        .map(
                            i => `<option value="${i + 1}" ${
                                                    i + 1 === quantity ? "selected" : ""
                                                }>${i + 1}</option>`
                        )
                        .join("")}
                                    </select>
                                </div>
                                <div class="actions">
                                    <span class="fw-bold">€${(product.price * quantity).toFixed(2)}</span>
                                    <button class="btn-trash" data-product-id="${product.id}" title="Remove item">🗑️</button>
                                </div>
                            </li>
                        `
                )
                .join("")}
            </ul>
            <h5 class="text-end">
                Total: €
                ${this._cartItems
                    .reduce((sum, item) => sum + item.product.price * item.quantity, 0)
                    .toFixed(2)}
            </h5>
            <h4 class="mt-4 text-end border-top pt-3">
                Grand Total: €
                <span class="text-success fw-bold">
                    ${this._cartItems
                        .reduce((sum, item) => sum + item.product.price * item.quantity, 0)
                        .toFixed(2)}
                </span>
            </h4>
            <button class="btn btn-dark w-100 mt-3">Proceed to checkout</button>
        `;
        }

        // Clear and append container
        this.shadowRoot.innerHTML = "";
        this.shadowRoot.appendChild(container);

        // Quantity change listeners
        this.shadowRoot.querySelectorAll("select.quantity-select").forEach(select => {
            select.addEventListener("change", event => {
                const target = event.target as HTMLSelectElement;
                const productId = Number(target.dataset.productId);
                const newQuantity = Number(target.value);
                this.handleQuantityChange(productId, newQuantity);
            });
        });

        // Remove buttons
        this.shadowRoot.querySelectorAll("button.btn-trash").forEach(button => {
            button.addEventListener("click", () => {
                const productId = Number(button.dataset.productId);
                this.handleRemoveItem(productId);
            });
        });
    }
}

customElements.define("webshop-cart", CartPageComponent);
