import { Product, WishlistItem } from "@shared/types";
import { toastStyle } from "@web/helpers/inline-css";
import { loadBootstrapSheet } from "@web/helpers/bootstrap";
import "@web/components/NavigationComponent";
import "@web/components/WelcomeComponent";
import "@web/components/FooterComponent";
import { html } from "@web/helpers/webComponents";
import { ProductService } from "@web/services/ProductService";

/**
 * Component voor de Products pagina
 * Laadt de producten, toont deze op de pagine en voegt functionaliteit toe
 * Bevat zoekfunctie, wishlistfunctie en productfuncties
 */
class ProductsPageComponent extends HTMLElement {
    private _productService = new ProductService();
    private _products: Product[] = [];
    private _searchTerms: string = "";

    /**
     * Wordt aangeroepen wanneer het element aan de DOM wordt toegevoegd.
     * Laadt Bootstrap CSS, haalt producten op en rendert de component.
     *
     * @returns {Promise<void>} Een Promise die resolved als alles geladen en gerenderd is.
     */
    public async connectedCallback(): Promise<void> {
        try {
            this.attachShadow({ mode: "open" });

            await this.loadBootstrapCSS();
            this._products = await this._productService.getAllProducts();

            this.render();
        }
        catch (error) {
            console.error("Fout bij laden van products pagina:", error);
            this.showToast("Er is iets misgegaan tijdens het laden.");
        }
    }

    /**
     * Rendert de volledige web layout met de event listeners
     */
    private render(): void {
        if (!this.shadowRoot) {
            return;
        }

        const element: HTMLElement = html`
            <div>
                <webshop-navigation></webshop-navigation>
                ${this.renderProductsHTML()}
                <webshop-footer></webshop-footer>
        
                <div id="toast" style="${toastStyle}"></div>
            </div>
        `;

        this.shadowRoot.firstChild?.remove();
        this.shadowRoot.append(element);

        this.searchFunctionality();
        this.productClickListeners();
        this.addToWishlist();
    }

    /**
     * Activeert de zoekfunctionaliteit en bijhorende event listeners.
     * Filtert producten op basis van input
     * Reset alle waardenen event listeners
     */
    private searchFunctionality(): void {
        const searchInputElement: Element | null | undefined = this.shadowRoot?.querySelector(".search-game-function");
        if (!(searchInputElement instanceof HTMLInputElement)) return;

        const searchButtonElement: Element | null | undefined = this.shadowRoot?.querySelector(".search-close-function");
        if (!(searchButtonElement instanceof HTMLButtonElement)) return;

        searchInputElement.addEventListener("input", (e: Event) => {
            // Haal de waardes op die wordt gegeven in de inputveld.
            this._searchTerms = (e.target as HTMLInputElement).value.toLowerCase();
            // // Reset de functionaliteit voor de productClickListener en addToWishlist
            this.resetProductsListener();
        });

        searchButtonElement.addEventListener("click", () => {
            // Reset alle invoervelden
            this._searchTerms = "";
            searchInputElement.value = "";
            // Reset de functionaliteit voor de productClickListener en addToWishlist
            this.resetProductsListener();
        });
    }

    /**
     * Filtert en retourneert HTML voor de producten in de zoekbalk.
     * Geeft aan als er geen producten zijn gevonden met de zoekterm
     */
    private renderProducts(): string {
        // Retourneer elke product in de database die beginnen met de letters in de zoekbalk.
        const filteredProducts: Product[] = this._products.filter(product => product.title.toLowerCase().startsWith(this._searchTerms));

        if (filteredProducts.length === 0) {
            return "<p class='text-muted text-center'>Geen producten gevonden.</p>";
        }

        return filteredProducts.map(product => `
            <div class="col-md-4">
                <div class="h-100 product-card" data-product-id="${product.product_id}" style="cursor: pointer;">
                    <div class="position-relative" style="height: 200px; border-radius: 10px; overflow: hidden;">
                            <img src="${product.cover ? product.cover : "/assets/img/fallback.png"}" alt="${product.title}" class="w-100 h-100 object-fit-cover" style="border-radius: 10px;">                        <div class="position-absolute top-0 end-0 m-2">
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

    /**
     * Reset de products overzicht op basis van de zoekterm.
     * Heractiveert clicklisteners en wishlistfunctionaliteit.
     */
    private resetProductsListener(): void {
        const productListElement: Element = this.shadowRoot?.querySelector("#product-list") as Element;
        productListElement.innerHTML = this.renderProducts();
        this.productClickListeners();
        this.addToWishlist();
    }

    /**
     * Click functionaliteit aan productkaarten zodat
     * gebruikers doorgestuurd worden naar de detailpagina
     * van deze product
     */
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

    /**
     * Voegt producten toe aan de wishlist.
     * Bevat check voor dubbele toevoeging
     * en toont een bericht
     */
    private addToWishlist(): void {
        if (!this.shadowRoot) return;

        const buttons: NodeListOf<Element> = this.shadowRoot.querySelectorAll("[data-product-id][data-action='wishlist']");

        buttons.forEach(button => {
            button.addEventListener("click", event => {
                event.stopPropagation();

                if (!(button instanceof HTMLElement)) return;

                const productId: string | null = button.getAttribute("data-product-id");
                if (!productId) return;

                // Haal wishlist data uit sessionStorage of maak een lege array aan
                const wishlistRaw: string | null = sessionStorage.getItem("wishlist");
                const wishlist: WishlistItem[] = wishlistRaw ? JSON.parse(wishlistRaw) as WishlistItem[] : [];

                // Zoek item in wishlist
                const alreadyInWishlist: boolean = wishlist.some(item => item.productId === Number(productId));

                if (!alreadyInWishlist) {
                    wishlist.push({ productId: Number(productId), quantity: 1 });
                    sessionStorage.setItem("wishlist", JSON.stringify(wishlist));
                    this.showToast("Added to wishlist!");
                }
                else {
                    this.showToast("Already in wishlist!");
                }
            });
        });
    }

    /**
     * Rendert de gehele HTML-structuur voor de productenpagina.
     */
    private renderProductsHTML(): string {
        return `
                <main>
                    <section class="text-center mb-5 mt-5 container">
                        ${this.renderBreadcrumbs()}
                        <h1 class="">A Library Built with Intention</h1>
                        <p class="text-muted">Not just a list of games — but a handpicked experience.<br>Explore, discover, and play with purpose.</p>
                        ${this.renderSearchbar()}
                    </section>   

                    <section class="container">
                        <div class="row g-3" id="product-list">
                            ${this.renderProducts()}
                        </div>
                    </section>
                </main>   
        `;
    }

    /**
     * Rendert breadcrumbs-navigatie.
     */
    private renderBreadcrumbs(): string {
        return `
            <nav class="mb-2">
                <small><a href="/" class="text-muted text-decoration-none">Home</a> / <span>All Games</span></small>
            </nav>        
        `;
    }

    /**
     * Rendert de zoekbalk voor het filteren van producten.
     */
    private renderSearchbar(): string {
        return `
            <div class="d-flex justify-content-center align-items-center gap-2 mt-4 flex-wrap ">
                <div class="input-group w-auto">
                    <span class="input-group-text bg-white border-end-0"><img src="/assets/img/icons/search.svg"></span>
                    <input type="text" class="form-control border-start-0 search-game-function" placeholder="Search a game.." />
                    <button class="btn btn-outline-secondary search-close-function" type="button">&times;</button>
                </div>
            </div>            
        `;
    }

    /**
     * Laadt de Bootstrap CSS in de Shadow DOM.
     */
    private async loadBootstrapCSS(): Promise<void> {
        const root: ShadowRoot = this.shadowRoot as ShadowRoot;
        const sheet: CSSStyleSheet = await loadBootstrapSheet();
        root.adoptedStyleSheets = [...root.adoptedStyleSheets, sheet];
    }

    /**
     * Toont (tijdelijk) een toastbericht.
     * @param message - De message die je wilt tonen.
     *
     * @example
     * this.showToast("Product is toegevoegd aan uw winkelwagen!")
     */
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
}

window.customElements.define("webshop-page-products", ProductsPageComponent);
