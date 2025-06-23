import { Product, ShadowRootWithAdopted } from "@shared/types";
import { bootstrapSheetPromise } from "@web/components/BootstrapSheetLoader";
import "@web/components/NavigationComponent";
import "@web/components/WelcomeComponent";
import "@web/components/FooterComponent";

import { html } from "@web/helpers/webComponents";
import { ProductService } from "@web/services/ProductService";
import { AddToWishlist } from "@web/utilities/addToWishlistUtils";
import { searchFunctionality } from "@web/utilities/searchFunctionalityUtils";

class ProductsPageComponent extends HTMLElement {
    private _productService = new ProductService();
    private _products: Product[] = [];
    private _searchTerms: string = "";
    private _getSearchTerms = (): string => this._searchTerms;
    private setSearchTerms = (terms: string): void => {
        this._searchTerms = terms;
    };

    public async connectedCallback(): Promise<void> {
        this.attachShadow({ mode: "open" });

        const root: ShadowRootWithAdopted = this.shadowRoot as ShadowRootWithAdopted;
        const sheet: CSSStyleSheet = await bootstrapSheetPromise;
        root.adoptedStyleSheets = [...root.adoptedStyleSheets, sheet];

        this._products = await this._productService.getAllProducts();

        console.log(this._products);

        this.render();
        if (!this.shadowRoot) return; // Of anders afhandelen

        searchFunctionality(
            this.shadowRoot,
            this._getSearchTerms,
            this.setSearchTerms,
            this.renderProducts.bind(this),
            this.productClickListeners.bind(this),
            AddToWishlist
        );
        this.productClickListeners();
        AddToWishlist(this.shadowRoot);
    }

    private render(): void {
        if (!this.shadowRoot) {
            return;
        }

        const element: HTMLElement = html`
            <div>
                <webshop-navigation></webshop-navigation>
                
                ${this.renderProductsHTML()}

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

    private renderProducts(): string {
        // Retourneer elke product in de database die beginnen met de letters in de zoekbalk.
        const filteredProducts: Product[] = this._products.filter(product => product.title.toLowerCase().startsWith(this._searchTerms));

        return filteredProducts.map(product => `
            <div class="col-md-4">
                <div class="h-100 product-card" data-product-id="${product.product_id}" style="cursor: pointer;">
                    <div class="position-relative" style="height: 200px; border-radius: 10px; overflow: hidden;">
                        <img src="${product.cover}" alt="${product.title}" class="w-100 h-100 object-fit-cover" style="border-radius: 10px;">
                        <div class="position-absolute top-0 end-0 m-2">
                            <button class="btn btn-light rounded-sm wishlist-btn" type="button" data-product-id="${product.product_id}" data-action="wishlist">
                                <img src="/assets/img/icons/heart.svg">
                            </button>
                        </div>
                    </div>
                    <div class="card-body py-3">
                        <h5 class="card-title">${product.title}</h5>
                        <p class="card-text">€${Number(product.price).toFixed(2)}</p>
                    </div>
                </div>
            </div>
        `).join("");
    }

    private productClickListeners(): void {
        this.shadowRoot?.querySelectorAll(".product-card").forEach(card => {
            card.addEventListener("click", () => {
                const productId: string | null = card.getAttribute("data-product-id");
                if (productId) {
                    window.location.href = `/product?id=${productId}`;
                }
            });
        });
    }

    private renderProductsHTML(): string {
        return `
                <main>
                    <section class="text-center mb-5 mt-5 container">
                        <nav class="mb-2">
                            <small><a href="/" class="text-muted text-decoration-none">Home</a> / <span>All Games</span></small>
                        </nav>
                        <h1 class="">A Library Built with Intention</h1>
                        <p class="text-muted">Not just a list of games — but a handpicked experience.<br>Explore, discover, and play with purpose.</p>

                        <div class="d-flex justify-content-center align-items-center gap-2 mt-4 flex-wrap ">
                            <div class="input-group w-auto">
                                <span class="input-group-text bg-white border-end-0"><img src="/assets/img/icons/search.svg"></span>
                                <input type="text" class="form-control border-start-0 search-game-function" placeholder="Search a game.." />
                                <button class="btn btn-outline-secondary search-close-function" type="button">&times;</button>
                            </div>
                        </div>
                    </section>   

                    <section class="container">
                        <div class="row g-3" id="product-list">
                            ${this.renderProducts()}
                        </div>
                    </section>

                    <section class="container">
                        <nav aria-label="Page navigation example">
                        <ul class="pagination justify-content-center">
                            <li class="page-item disabled">
                            <a class="page-link">Previous</a>
                            </li>
                            <li class="page-item"><a class="page-link" href="#">1</a></li>
                            <li class="page-item"><a class="page-link" href="#">2</a></li>
                            <li class="page-item"><a class="page-link" href="#">3</a></li>
                            <li class="page-item">
                            <a class="page-link" href="#">Next</a>
                            </li>
                        </ul>
                        </nav>                     
                    </section>
                </main>        
        `;
    }
}

window.customElements.define("webshop-page-products", ProductsPageComponent);
