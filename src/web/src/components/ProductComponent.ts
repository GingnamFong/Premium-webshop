import { Product } from "@shared/types";
import { html } from "@web/helpers/webComponents";
import { ProductService } from "@web/services/ProductService";

export class ProductComponent extends HTMLElement {
    private _productService = new ProductService();

    public async connectedCallback(): Promise<void> {
        this.attachShadow({ mode: "open" });

        const product: Product = await this._productService.getProduct(1); // voorbeeld-ID
        console.log(product);
        this.render(product);
    }

    private render(product: { title: string }): void {
        if (!this.shadowRoot) return;

        const element: HTMLElement = html`
            <div>
                <h2>${product.title}</h2>
            </div>
        `;

        this.shadowRoot.firstChild?.remove();
        this.shadowRoot.append(element);
    }
}

window.customElements.define("webshop-product", ProductComponent);
