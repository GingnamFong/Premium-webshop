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

        const products: Product[] = await Promise.all(
            cart.map(async item => {
                try {
                    const product: Product = await this._productService.getProduct(item.productId) as Product;
                    console.log("Fetched product from DB:", product);
                    return product;
                }
                catch (error) {
                    console.error(`Failed to fetch product ID ${item.productId}:`, error);
                    const fallbackProduct: Product = {
                        id: item.productId,
                        title: "Unknown Product",
                        price: 0,
                    };
                    return fallbackProduct;
                }
            })
        );

        this._cartItems = products.map((product, index) => ({
            product: {
                ...(product as Product),
                price: Number((product as Product).price),
            },
            quantity: cart[index].quantity,
        }));
    }

    private render(): void {
        if (!this.shadowRoot) {
            return;
        }

        const element: HTMLElement = html`
        <div class="container py-5">
            <h1 class="mb-4">Your Cart</h1>

            ${this._cartItems.length === 0
                ? html`<p>Your cart is empty.</p>`
                : html`
                      <ul class="list-group mb-4">
                          ${this._cartItems.map(
                              ({ product, quantity }) => html`
                                  <li class="list-group-item d-flex justify-content-between align-items-center">
                                      <div>
                                          <strong>${product.title}</strong><br />
                                          €${product.price.toFixed(2)} x ${quantity}
                                      </div>
                                      <span class="fw-bold">
                                          €${(product.price * quantity).toFixed(2)}
                                      </span>
                                  </li>
                              `
                          )}
                      </ul>

                      <h5 class="text-end">
                          Total: €
                          ${this._cartItems
                              .reduce(
                                  (sum, item) =>
                                      sum + item.product.price * item.quantity,
                                  0
                              )
                              .toFixed(2)}
                      </h5>
                  `}
        </div>
    `;

        // Clear previous content before appending new
        this.shadowRoot.innerHTML = "";
        this.shadowRoot.appendChild(element);
    }
}

customElements.define("webshop-cart", CartPageComponent);
