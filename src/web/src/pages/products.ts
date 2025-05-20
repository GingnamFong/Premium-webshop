import { Product } from "@shared/types";
import { bootstrapSheetPromise } from "@web/components/BootstrapSheetLoader";
import "@web/components/NavigationComponent";
import "@web/components/WelcomeComponent";

import { html } from "@web/helpers/webComponents";
import { ProductService } from "@web/services/ProductService";

interface ShadowRootWithAdopted extends ShadowRoot {
    adoptedStyleSheets: CSSStyleSheet[];
}

class ProductsPageComponent extends HTMLElement {
    private _productService = new ProductService();
    private _products: Product[] = [];

    public async connectedCallback(): Promise<void> {
        this.attachShadow({ mode: "open" });

        this._products = await this._productService.getAllProducts();

        console.log(this._products);

        this.render();
    }

    private render(): void {
        if (!this.shadowRoot) {
            return;
        }

        const titlesList: string = `
            <ul>
                ${this._products.map(p => `<li>${p.title}</li>`).join("")}
            </ul>
        `;

        const element: HTMLElement = html`
            <main class="container ">
                <webshop-navigation></webshop-navigation>

                <div class="container">
                    <h1>
                        All Products
                    </h1>

                    <div>
                        ${titlesList}
                    </div>

                    <p>
                        Dit is products.html!
                    </p>
                </div>
            </main>
        `;

        this.shadowRoot.firstChild?.remove();
        this.shadowRoot.append(element);
    }
}

window.customElements.define("webshop-page-products", ProductsPageComponent);
