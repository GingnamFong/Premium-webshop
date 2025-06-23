import { Product, ShadowRootWithAdopted } from "@shared/types";
import { bootstrapSheetPromise } from "@web/components/BootstrapSheetLoader";
import { html } from "@web/helpers/webComponents";
import { ProductService } from "@web/services/ProductService";
import "@web/components/NavigationComponent";
import "@web/components/WelcomeComponent";
import "@web/components/FooterComponent";
import { bindEventListeners } from "@web/utilities/bindEventListenersUtils";
import { updateSessionList } from "@web/utilities/updateSessionListUtils";

export class ProductPageComponent extends HTMLElement {
    private _productService = new ProductService();
    private _product: Product | null = null;
    private _editions: Product[] = [];

    public async connectedCallback(): Promise<void> {
        this.attachShadow({ mode: "open" });

        const root: ShadowRootWithAdopted = this.shadowRoot as ShadowRootWithAdopted;
        const sheet: CSSStyleSheet = await bootstrapSheetPromise;
        root.adoptedStyleSheets = [...root.adoptedStyleSheets, sheet];

        const productId: string | null = new URLSearchParams(window.location.search).get("id");

        if (productId) {
            this._product = await this._productService.getProduct(Number(productId));
        }
        if (this._product) {
            this._editions = await this._productService.getProductEditions(this._product.title);
        }

        document.title = `GameHub | ${this._product?.title ?? "Product"}`;
        this.render();
        bindEventListeners(this.shadowRoot, updateSessionList.bind(this));
    }

    private render(): void {
        if (!this.shadowRoot) return;

        const element: HTMLElement = html`
            <div>
                ${this.renderHeader()}
                <main>
                    ${this.renderBanner()}
                    ${this.renderImageGallery()}
                    ${this.renderHeading()}
                    ${this.renderEditions()}
                </main>
                ${this.renderFooter()}
                ${this.renderToast()}
            </div>
        `;

        this.shadowRoot.innerHTML = "";
        this.shadowRoot.appendChild(element);
    }

    private renderHeader(): HTMLElement {
        return html`<webshop-navigation></webshop-navigation>`;
    }

    private renderFooter(): HTMLElement {
        return html`<webshop-footer></webshop-footer>`;
    }

    private renderToast(): HTMLElement {
        return html`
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
            ">Added to cart!</div>
        `;
    }

    private renderBanner(): HTMLElement {
        const product: Product | null = this._product;
        if (!product) return html`<div>Banner not available.</div>`;

        return html`
            <section class="position-relative overflow-hidden" style="height: 60vh;">
                <img src="${product.banner}" alt="${product.title}" class="position-absolute top-0 start-0 w-100 h-100 object-fit-cover" style="z-index: -2;">
                <div class="position-absolute top-0 start-0 w-100 h-100" style="background: linear-gradient(90deg,rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.7) 46%, rgba(0, 0, 0, 0) 100%); z-index: -1;"></div>
                <div class="container text-white d-flex flex-column justify-content-center align-items-start h-100" style="z-index: 1;">
                    <nav class="mb-2">
                        <small>
                            <a href="/" class="text-white text-decoration-none me-2">Home</a>
                            <span class="me-2">/</span>
                            <a href="/products" class="text-white text-decoration-none me-2">All Games</a>
                            <span class="me-2">/</span>
                            <a href="/" class="text-white text-decoration-none">${product.title}</a>
                        </small>
                    </nav>
                    <h1 class="display-4 fw-bold">${product.title}</h1>
                    <h4 class="fw-lighter mt-2 mb-3">€${Number(product.price).toFixed(2)}</h4>
                    <div class="d-flex align-center">
                        <button class="btn btn-light me-2" style="width: 150px" data-product-id="${product.product_id}">Add to Cart</button>
                        <button class="btn btn-light" data-product-id="${product.product_id}" data-action="wishlist"><img src="/assets/img/icons/heart.svg"></button>
                    </div>
                </div>
            </section>
        `;
    }

    private renderImageGallery(): HTMLElement {
        const product: Product | null = this._product;
        if (!product) return html``;

        return html`
        <section class="py-5">
            <div class="container">
                <div class="row g-4">
                    ${[1, 2, 3].map(() => html`
                        <div class="col-md-4">
                            <div class="image-container">
                                <img src="https://placehold.co/300x300" alt="${product.title}">
                                <div class="gradient-overlay"></div>
                            </div>
                        </div>
                    `)}
                </div>
            </div>
        </section>
    `;
    }

    private renderHeading(): HTMLElement {
        const product: Product | null = this._product;
        if (!product) return html``;

        return html`
            <section class="py-5">
                <div class="container">
                    <div class="row">
                        <div class="col-md-6">
                            <h2>${product.body_header}</h2>
                        </div>
                        <div class="col-md-6">
                            <p>${product.body_description}</p>
                        </div>
                    </div>
                </div>
            </section>
        `;
    }

    private renderEditions(): HTMLElement {
        if (!this._product) return html``;

        const standardEditions: Product[] = this._editions.filter(p => p.editions !== "Collectors");
        const collector: Product | undefined = this._editions.find(p => p.editions === "Collectors");

        const standardHTML: HTMLElement[] = standardEditions.map(product => html`
        <div class="col-md-6">
            <div class="card shadow-sm rounded-4 h-100">
                <img src="${product.banner}" class="card-img-top rounded-top-4" alt="${product.title} Edition" style="height: 200px; object-fit: cover;">
                <div class="card-body d-flex flex-column justify-content-between h-100">
                    <div>
                        <small class="text-muted">${product.title}</small>
                        <div class="d-flex justify-content-between align-items-center mt-1 mb-2">
                            <h5 class="card-title m-0">${product.editions} Edition</h5>
                            <span class="fw-semibold">€${Number(product.price).toFixed(2)}</span>
                        </div>
                    </div>
                    <button class="btn btn-dark w-100 mt-3" data-product-id="${product.product_id}">Add to Cart</button>
                </div>
            </div>
        </div>
    `);

        const collectorHTML: HTMLElement | undefined = collector && html`
        <section class="bg-black text-white py-5">
            <div class="container">
                <div class="text-center mb-5">
                    <p class="text-uppercase text-warning mb-1 fw-light">COLLECTORS EDITION</p>
                    <h2>Own a Piece of Gaming History.</h2>
                </div>
                <div class="row g-0 shadow rounded overflow-hidden" style="background-color: #2A3132;">
                    <div class="col-md-5">
                        <img src="${collector.cover}" alt="${collector.title}" class="img-fluid w-100 h-100 object-fit-cover">
                    </div>
                    <div class="col-md-7 p-5 d-flex flex-column justify-content-between">
                        <button class="btn btn-outline-light position-absolute top-0 end-0 m-3" data-product-id="${collector.product_id}" data-action="wishlist">
                            <img src="/assets/img/icons/heart.svg" alt="Wishlist" width="20" style="filter: invert(1);">
                        </button>
                        <div>
                            <h6 class="mb-1 fw-light">${collector.title}</h6>
                            <div class="d-flex justify-content-between">
                                <h3>${collector.editions} Edition</h3>
                                <p class="h5 mt-2">€${collector.price}</p>
                            </div>
                            <hr class="bg-secondary">
                            <div class="row text-white small">
                                <div class="col-6">
                                    <ul class="list-unstyled">
                                        <li>• 20.000 tokens</li>
                                        <li>• Minecraft Cook Book</li>
                                        <li>• In-Game Cape</li>
                                    </ul>
                                </div>
                                <div class="col-6">
                                    <ul class="list-unstyled">
                                        <li>• 24/7 Game Hosting</li>
                                        <li>• Vinyl Soundtrack</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <button class="btn btn-light w-100 mt-2" data-product-id="${collector.product_id}">Add to Cart</button>
                    </div>
                </div>
            </div>
        </section>
    `;

        return html`
        <section class="py-5 bg-light">
            <div class="container">
                <div class="row g-4">
                    ${standardHTML}
                </div>
            </div>
            ${collectorHTML}
        </section>
    `;
    }
}

window.customElements.define("webshop-page-product", ProductPageComponent);
