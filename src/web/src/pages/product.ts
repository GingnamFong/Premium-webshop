import { Product, WishlistItem, CartItem } from "@shared/types";
import { toastStyle } from "@shared/inline-css";
import { loadBootstrapSheet } from "@shared/bootstrap";
import "@web/components/NavigationComponent";
import "@web/components/WelcomeComponent";
import "@web/components/FooterComponent";
import { html } from "@web/helpers/webComponents";
import { ProductService } from "@web/services/ProductService";

/**
 * Component voor de product pagina.
 * Geeft details van een product op basis van de productId.
 * Bevat productpagina, edities en functionaliteit
 * voor toevoegen aan wishlist en winkelwagen.
 */
class ProductPageComponent extends HTMLElement {
    private _productService = new ProductService();
    private _product: Product | null = null;
    private _editions: Product[] = [];

    /**
     * Wordt aangeroepen wanneer het element aan de DOM wordt toegevoegd.
     * Laadt het product, de edities, past de pagina titel aan,
     * en rendert de content.
     * Voeg event listeners toe voor de winkelwagen en wishlist
     * Laadt de Bootstrap CSS en rendert het component
     */
    public async connectedCallback(): Promise<void> {
        try {
            this.attachShadow({ mode: "open" });

            await this.loadBootstrapCSS();

            const urlParams: URLSearchParams = new URLSearchParams(window.location.search);
            const productId: string | null = urlParams.get("id");

            if (productId) {
                this._product = await this._productService.getProduct(Number(productId));
                this._editions = await this._productService.getProductEditions(this._product.title);
            }

            document.title = `GameHub | ${this._product?.title}`;

            this.render();
            this.addToCart();
            this.addToWishlist();
        }
        catch (error) {
            console.error("Fout bij laden van product:", error);
            this.showToast("Er is iets misgegaan tijdens het laden.");
        }
    }

    /**
     * Rendert de volledige web layout met opgesplitste functionaliteit
     */
    private render(): void {
        if (!this.shadowRoot) {
            return;
        }

        const element: HTMLElement = html`
            <div>
                <webshop-navigation></webshop-navigation>

                <main>
                    ${this.renderBanner()}
                    ${this.renderImageGallery()}
                    ${this.renderHeading()}
                    ${this.renderEditions()}
                </main>

                <webshop-footer></webshop-footer>
                <div id="toast" style="${toastStyle}"></div></div>
            </div>
        `;

        this.shadowRoot.firstChild?.remove();
        this.shadowRoot.append(element);
    }

    /**
     * Rendert het banner gedeelte met productafbeelding, titel, prijs en actieknoppen.
     *
     * @returns {HTMLElement} Het banner element als HTMLElement.
     */
    private renderBanner(): HTMLElement {
        const product: Product | null = this._product;

        if (!product) {
            return html`
                <section class="position-relative overflow-hidden">
                    <div class="container text-white d-flex flex-column justify-content-center " style="z-index: 1;">
                        <<h1 class="display-4 fw-bold text-center" style="margin-top: 10px; line-height: 1; color: #000">Product niet gevonden</h1>>
                    </div>
                </section>
            `;
        }

        return html`
            <section class="position-relative overflow-hidden" style="height: 60vh;">
                <img src="${product.banner ? product.banner : "/assets/img/fallback.png"}" 
                        alt="${product.title}"
                        class="position-absolute top-0 start-0 w-100 h-100 object-fit-cover"
                        style="z-index: -2;">

                <div class="position-absolute top-0 start-0 w-100 h-100"
                    style="background: linear-gradient(90deg,rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.7) 46%, rgba(0, 0, 0, 0) 100%); z-index: -1;">
                </div>  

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
                    <h1 class="display-4 fw-bold" style="margin-top: 10px; line-height: 1">${product.title}</h1>
                    <h4 class="fw-lighter" style="margin: 15px 0;">€${Number(product.price).toFixed(2)}</h4>
                    <div class="d-flex align-center">
                        <button class="btn btn-light me-2" style="width: 150px" data-product-id="${product.product_id}" data-action="add-to-cart">Add to Cart</button>
                        <button class="btn btn-light me-2" data-product-id="${product.product_id}" data-action="wishlist"><img src="/assets/img/icons/heart.svg"></button>
                    </div>
                </div>
            </section>        
        `;
    }

    /**
     * Rendert de afbeeldingsgalerij sectie (met voorbeeldafbeeldingen).
     *
     * @returns {HTMLElement} Het image gallery element als HTMLElement.
     */
    private renderImageGallery(): HTMLElement {
        const product: Product | null = this._product;

        if (!product) {
            return html`
                <section class="py-5">
                    <div class="container text-center">
                        <p>Geen afbeeldingen beschikbaar</p>
                    </div>
                </section>
            `;
        }

        return html`
                <section class="py-5">
                    <div class="container">
                        <div class="row g-4">
                            <div class="col-md-4">
                                <div class="image-container">
                                    <img src="https://placehold.co/300x300" alt="${product.title}">
                                    <div class="gradient-overlay"></div>
                                </div>
                            </div>
                            <div class="col-md-4">
                                <div class="image-container">
                                    <img src="https://placehold.co/300x300" alt="${product.title}">
                                    <div class="gradient-overlay"></div>
                                </div>
                            </div>
                            <div class="col-md-4">
                                <div class="image-container">
                                    <img src="https://placehold.co/300x300" alt="${product.title}">
                                    <div class="gradient-overlay"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>`;
    }

    /**
     * Rendert de sectie met producttitel en omschrijving.
     *
     * @returns {HTMLElement} Het heading element als HTMLElement.
     */
    private renderHeading(): HTMLElement {
        const product: Product | null = this._product;

        if (!product) {
            return html`
                <section class="py-5">
                    <div class="container text-center">
                        <p>Productinformatie niet beschikbaar.</p>
                    </div>
                </section>
            `;
        }

        return html`
                <section class="py-5">
                    <div class="container">
                        <div class="row">
                            <div class="col-md-6">
                                <h2>${product.body_header}</h2>
                            </div>
                            <div class="col-md-6">
                                <p >${product.body_description}</p>
                            </div>
                        </div>
                    </div>
                </section>`;
    }

    /**
     * Rendert de beschikbare edities van het product.
     * Toont standaard edities en, indien aanwezig, een speciale collectors edition.
     *
     * @returns {HTMLElement} De sectie met product edities.
     */
    private renderEditions(): HTMLElement {
        const editions: Product[] = this._editions;

        const standardEditions: Product[] = editions.filter(product => product.editions !== "Collectors");
        const collectorEdition: Product | undefined = editions.find(product => product.editions === "Collectors");

        return html`
            <section class="py-5 bg-light">
                ${standardEditions.length > 0
                    ? html`
                        <div class="container py-5">
                            <div class="row g-4">
                                ${standardEditions.map(product => this.renderStandardEdition(product))}
                            </div>
                        </div>
                    `
                    : null
                }

                ${collectorEdition ? this.renderCollectorEdition(collectorEdition) : ""}
            </section>
        `;
    }

    /**
     * Event listeners van "Add to Cart" knoppen.
     * Beheert de winkelwagen in sessionStorage,
     * toont een melding na toevoegen.
     */
    private addToCart(): void {
        if (!this.shadowRoot) return;

        const buttons: NodeListOf<Element> = this.shadowRoot.querySelectorAll("[data-product-id][data-action='add-to-cart']");

        buttons.forEach(button => {
            button.addEventListener("click", (event: Event) => {
                event.stopPropagation();

                if (!(button instanceof HTMLElement)) return;

                const productId: string | null = button.getAttribute("data-product-id");
                if (!productId) return;

                // Haal winkelwagen data uit sessionStorage of maak een lege array aan
                const cartRaw: string | null = sessionStorage.getItem("cart");
                const cart: CartItem[] = cartRaw ? JSON.parse(cartRaw) as { productId: number; quantity: number }[] : [];

                // Zoek item in winkelwagen
                const existingItem: CartItem | undefined = cart.find(item => item.productId === Number(productId));

                if (existingItem) {
                    existingItem.quantity += 1;
                }
                else {
                    cart.push({ productId: Number(productId), quantity: 1 });
                }

                // Sla bijgewerkte winkelwagen op
                sessionStorage.setItem("cart", JSON.stringify(cart));
                this.showToast("Added to cart!");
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

                const wishlistRaw: string | null = sessionStorage.getItem("wishlist");
                const wishlist: WishlistItem[] = wishlistRaw ? JSON.parse(wishlistRaw) as WishlistItem[] : [];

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

    /**
     * Laadt de Bootstrap CSS in de Shadow DOM.
     */
    private async loadBootstrapCSS(): Promise<void> {
        const root: ShadowRoot = this.shadowRoot as ShadowRoot;
        const sheet: CSSStyleSheet = await loadBootstrapSheet();
        root.adoptedStyleSheets = [...root.adoptedStyleSheets, sheet];
    }

    /**
     * Rendert HTML voor een standaard editie van het product.
     *
     * Toont de banner, titel, editie, prijs en een knop
     * om het product aan het winkelmandje toe te voegen.
     *
     * @param {Product} product - De productinformatie voor de standaard editie.
     * @returns {HTMLElement} Een HTML component met productdetails.
     */
    private renderStandardEdition(product: Product): HTMLElement {
        return html`
            <div class="col-md-6">
                <div class="card shadow-sm rounded-4 h-100">
                    <img src="${product.banner}" class="card-img-top rounded-top-4" alt="Minecraft ${product.editions} Edition" style="height: 200px; object-fit: cover;">
                    <div class="card-body d-flex flex-column justify-content-between h-100">
                        <div>
                            <small class="text-muted">${product.title}</small>
                            <div class="d-flex justify-content-between align-items-center mt-1 mb-2">
                                <h5 class="card-title m-0">${product.editions} Edition</h5>
                                <span class="fw-semibold">€${Number(product.price).toFixed(2)}</span>
                            </div>
                        </div>
                        <button class="btn btn-dark w-100 mt-3" data-product-id="${product.product_id}" data-action="add-to-cart">Add to Cart</button>
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * Rendert HTML voor de speciale Collectors Edition.
     *
     * Toont de banner, titel, editie, prijs en een lijst van exclusieve inhoud,
     * zoals fysieke en digitale extra's met zijn eigen unieke styling.
     *
     * @param {Product} product - De productinformatie voor de Collectors Edition.
     * @returns {HTMLElement} Een HTML component voor de Collectors Edition.
     */
    private renderCollectorEdition(product: Product): HTMLElement {
        return html`
            <section class="bg-black text-white py-5">
                <div class="container">
                    <div class="text-center mb-5">
                        <p class="text-uppercase text-warning mb-1 fw-light">COLLECTORS EDITION</p>
                        <h2>Own a Piece of Gaming History.</h2>
                    </div>
                    <div class="row justify-content-center align-items-stretch g-0 shadow rounded overflow-hidden" style="background-color: #2A3132;">
                        <div class="col-md-5 position-relative">
                            <img src="${product.cover ? product.cover : "assets/img/fallback.png"}" alt="${product.title} Collector's Edition" class="img-fluid w-100 h-100 object-fit-cover" />
                        </div>
                        <div class="col-md-7 p-5 position-relative d-flex flex-column justify-content-between">
                            <button class="btn btn-outline-light position-absolute top-0 end-0 m-3" data-product-id="${product.product_id}" data-action="wishlist">
                                <img src="/assets/img/icons/heart.svg" alt="Wishlist" width="20" style="filter: invert(1);" />
                            </button>
                            <div>
                                <h6 class="mb-1 fw-light" style="color: #EEEFF2">${product.title}</h6>
                                <div class="d-flex justify-content-between">
                                    <h3 class="text-white">${product.editions} Edition</h3>
                                    <p class="h5 mt-2 text-light">€${product.price}</p>
                                </div>
                                <hr class="bg-secondary" />
                                <div class="row text-white">
                                    <div class="col-6">
                                        <ul class="list-unstyled small" style="color: #EEEFF2;">
                                            <li>• 20.000 tokens</li>
                                            <li>• Minecraft Cook Book</li>
                                            <li>• In-Game Cape</li>
                                        </ul>
                                    </div>
                                    <div class="col-6">
                                        <ul class="list-unstyled small" style="color: #EEEFF2;">
                                            <li>• 24/7 Game Hosting</li>
                                            <li>• Vinyl Soundtrack</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                            <div class="mt-3">
                                <button class="btn btn-light w-100 mt-2" data-product-id="${product.product_id}" data-action="add-to-cart">
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        `;
    }
}

window.customElements.define("webshop-page-product", ProductPageComponent);
