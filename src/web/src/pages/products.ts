import { Product, ShadowRootWithAdopted } from "@shared/types";
import { bootstrapSheetPromise } from "@web/components/BootstrapSheetLoader";
import "@web/components/NavigationComponent";
import "@web/components/WelcomeComponent";
import "@web/components/FooterComponent";
import { html } from "@web/helpers/webComponents";
import { ProductService } from "@web/services/ProductService";
import { AddToWishlist } from "@web/utilities/addToWishlistUtils";
import { searchFunctionality } from "@web/utilities/searchFunctionalityUtils";

/**
 * ProductsPageComponent is een custom HTML element dat een lijst van producten toont.
 * Het bevat functionaliteit voor zoeken, productkaarten weergeven, en het toevoegen van producten aan de wishlist.
 */
class ProductsPageComponent extends HTMLElement {
    /** Service voor het ophalen van productgegevens. */
    private _productService: ProductService = new ProductService();

    /** Lijst van producten op de pagina. */
    private _products: Product[] = [];

    /** Zoektermen voor filtering van producten. */
    private _searchTerms: string = "";

    /** Haalt de zoektermen op. */
    private _getSearchTerms = (): string => this._searchTerms;

    /** Zet de zoektermen in de component. */
    private setSearchTerms = (terms: string): void => {
        this._searchTerms = terms;
    };

    /**
     * Callback functie wanneer het component aan de DOM wordt toegevoegd.
     * Haalt productgegevens op, past de zoekfunctionaliteit toe, en rendert de pagina.
     */
    public async connectedCallback(): Promise<void> {
        this.attachShadow({ mode: "open" });

        const root: ShadowRootWithAdopted = this.shadowRoot as ShadowRootWithAdopted;
        const sheet: CSSStyleSheet = await bootstrapSheetPromise;
        root.adoptedStyleSheets = [...root.adoptedStyleSheets, sheet];

        // Haal producten op
        this._products = await this._productService.getAllProducts();
        console.log(this._products);

        // Render de volledige inhoud (met render functie)
        this.render();

        // Zorg ervoor dat de zoekfunctionaliteit werkt
        if (this.shadowRoot) {
            searchFunctionality(
                this.shadowRoot,
                this._getSearchTerms,
                this.setSearchTerms,
                this.renderProducts.bind(this),
                this.productClickListeners.bind(this),
                AddToWishlist
            );
        }

        // Klik event listeners voor producten
        this.productClickListeners();
        AddToWishlist(this.shadowRoot);
    }

    /**
     * Render de volledige HTML van de pagina.
     * Dit omvat de header, zoeksectie, productenlijst, en footer.
     */
    private render(): void {
        if (!this.shadowRoot) return;

        const element: HTMLElement = html`
        <div>
            <webshop-navigation></webshop-navigation>
            ${this.renderMainContent()}
            <webshop-footer></webshop-footer>
            ${this.renderToast()}
        </div>
    `;

        // Reset de shadowRoot en voeg de nieuwe inhoud toe
        this.shadowRoot.innerHTML = "";
        this.shadowRoot.appendChild(element);
    }

    /**
     * Render een toastmelding die bijvoorbeeld verschijnt als een product aan de winkelwagen wordt toegevoegd.
     * @returns {string} HTML voor de toastmelding.
     */
    private renderToast(): string {
        return `  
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

    /**
     * Filter de producten op basis van de ingevoerde zoektermen.
     * @returns {Product[]} De gefilterde lijst van producten.
     */
    private filterProducts(): Product[] {
        return this._products.filter(product => product.title.toLowerCase().startsWith(this._searchTerms));
    }

    /**
     * Render de HTML voor een enkele productkaart.
     * @param product {Product} Het product dat weergegeven moet worden.
     * @returns {string} HTML voor de productkaart.
     */
    private renderProductCard(product: Product): string {
        return `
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
    `;
    }

    /**
     * Render de lijst van producten.
     * @returns {string} HTML van de productenlijst.
     */
    private renderProductsList(): string {
        const filteredProducts: Product[] = this.filterProducts();
        return filteredProducts.map(product => this.renderProductCard(product)).join("");
    }

    /**
     * Render de producten.
     * @returns {string} De HTML van de gefilterde producten.
     */
    private renderProducts(): string {
        return this.renderProductsList();
    }

    /**
     * Voeg een klik-event listener toe aan een productkaart die de gebruiker naar de productpagina leidt.
     * @param card {HTMLElement} Het productcard-element waar de listener aan toegevoegd wordt.
     */
    private addProductClickListener(card: HTMLElement): void {
        card.addEventListener("click", () => {
            const productId: string | null = card.getAttribute("data-product-id");
            if (productId) {
                window.location.href = `/product?id=${productId}`;
            }
        });
    }

    /**
     * Voeg klik-event listeners toe aan alle productkaarten.
     */
    private productClickListeners(): void {
        const cards: NodeListOf<Element> | undefined = this.shadowRoot?.querySelectorAll(".product-card");
        cards?.forEach((card: Element) => this.addProductClickListener(card as HTMLElement)); // cast naar HTMLElement
    }

    /**
     * Render de zoeksectie bovenaan de pagina.
     * @returns {string} HTML voor de zoeksectie.
     */
    private renderSearchSection(): string {
        return `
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
    `;
    }

    /**
     * Render de paginatie sectie voor de productenlijst.
     * @returns {string} HTML van de paginatie.
     */
    private renderPagination(): string {
        return `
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
    `;
    }

    /**
     * Render de hoofdinhoud van de pagina, inclusief de productenlijst en zoeksectie.
     * @returns {string} HTML van de hoofdinhoud.
     */
    private renderMainContent(): string {
        return `
        <main>
            ${this.renderSearchSection()}
            <section class="container">
                <div class="row g-3" id="product-list">
                    ${this.renderProducts()}
                </div>
            </section>
            ${this.renderPagination()}
        </main>        
    `;
    }
}

// Registreer het custom element
window.customElements.define("webshop-page-products", ProductsPageComponent);
