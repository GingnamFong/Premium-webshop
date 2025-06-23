import "@web/components/NavigationComponent";
import "@web/components/WelcomeComponent";
import "@web/components/FooterComponent";
import { ProductService } from "@web/services/ProductService";
import { Product, ShadowRootWithAdopted } from "@shared/types";
import { html } from "@web/helpers/webComponents";
import { bootstrapSheetPromise } from "@web/components/BootstrapSheetLoader";
import { showToast } from "@web/utilities/showToastUtils";

/**
 * WishlistPageComponent is een custom HTML element dat de verlanglijst toont.
 * Het maakt verbinding met de productservice en toont de producten in de wishlist.
 */
class WishlistPageComponent extends HTMLElement {
    private _productService = new ProductService();
    private _wishlistProducts: Product[] = [];

    /**
     * Callback functie wanneer het component aan de DOM wordt toegevoegd.
     * Dit koppelt een Shadow DOM en rendert de pagina met producten in de wishlist.
     */
    public async connectedCallback(): Promise<void> {
        this.attachShadow({ mode: "open" });

        const root: ShadowRootWithAdopted = this.shadowRoot as ShadowRootWithAdopted;
        const sheet: CSSStyleSheet = await bootstrapSheetPromise;
        root.adoptedStyleSheets = [...root.adoptedStyleSheets, sheet];

        this._wishlistProducts = await this.loadWishlistProducts();
        this.render();
        this.setupEventListeners();
    }

    /**
     * Laad de producten die in de wishlist staan vanuit de sessie-opslag.
     * @returns Een lijst van producten die in de wishlist staan.
     */
    private async loadWishlistProducts(): Promise<Product[]> {
        const wishlistRaw: string | null = sessionStorage.getItem("wishlist");
        const wishlist: { productId: number; quantity: number }[] = wishlistRaw ? JSON.parse(wishlistRaw) as { productId: number; quantity: number }[] : [];
        return await Promise.all(
            wishlist.map(item => this._productService.getProduct(item.productId))
        );
    }

    /**
     * Render de gehele HTML voor de pagina, inclusief navigatie, inhoud en footer.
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

        this.shadowRoot.firstChild?.remove();
        this.shadowRoot.append(element);
    }

    /**
     * Render de hoofdinhoud van de pagina, inclusief de producten in de wishlist.
     * @returns Een HTML string met de producten en de desbetreffende knoppen.
     */
    private renderMainContent(): string {
        return `
            <main class="container py-5">
                <nav class="mb-2">
                    <small>
                        <a href="/" class="text-black text-decoration-none me-2">Home</a>
                        <span class="me-2">/</span>
                        <a href="#" class="text-black text-decoration-none">Wishlist</a>
                    </small>
                </nav>                
                <h2 class="mb-4">My wishlist</h2>
                <div class="row g-4">
                    ${this._wishlistProducts.length === 0
                        ? "<p>Your wishlist is empty.</p>"
                        : this._wishlistProducts.map(product => this.renderProductCard(product)).join("")
                    }
                </div>
            </main>
        `;
    }

    /**
     * Render een productcard voor een product in de wishlist.
     * @param product Het product dat in de wishlist staat.
     * @returns Een HTML string voor de productcard.
     */
    private renderProductCard(product: Product): string {
        return `
            <div class="col-md-4 mb-4">
                <div class="wishlist-card shadow-sm rounded-4 p-3 h-100 bg-white d-flex flex-column">
                    <a href="/product.html?id=${product.product_id}" class="text-decoration-none text-dark">
                        <img src="${product.banner}" alt="${product.title}" class="wishlist-img rounded-3" style="height: 180px; width: 100%; object-fit: cover;">
                        <div class="py-4">
                            <h5 class="mb-1">${product.title}</h5>
                            <p class="mb-2 text-muted small">${product.editions} Edition</p>
                            <div class="fw-bold fs-5">€${Number(product.price).toFixed(2).replace(".", ",")}</div>
                        </div>
                    </a>
                    ${this.renderProductButtons(product.product_id)}
                </div>
            </div>
        `;
    }

    /**
     * Render de knoppen voor een product, zoals "Add to Cart" en "Remove from Wishlist".
     * @param productId Het ID van het product.
     * @returns Een HTML string voor de knoppen.
     */
    private renderProductButtons(productId: number): string {
        return `
            <div class="mt-auto d-flex gap-2 align-items-stretch">
                <button class="btn btn-dark flex-grow-1 rounded-3" data-product-id="${productId}">
                    Add to Cart
                </button>
                <button class="btn btn-outline-secondary d-flex align-items-center justify-content-center rounded-3" style="width: 42px; height: 42px;" data-product-id="${productId}" data-action="remove" title="Remove from Wishlist">
                    <img src="/assets/img/icons/trash.svg" style="width: 20px; height: 20px">
                </button>
            </div>
        `;
    }

    /**
     * Render een toast bericht voor acties zoals toevoegen aan de winkelwagen of verwijderen van de wishlist.
     * @returns Een HTML element voor de toast.
     */
    private renderToast(): HTMLElement {
        const toast: HTMLDivElement = document.createElement("div");
        toast.id = "toast";
        toast.style.cssText = this.getToastStyles();
        return toast;
    }

    /**
     * Geeft de CSS-stijlen voor de toast.
     * @returns CSS stijlen voor de toast.
     */
    private getToastStyles(): string {
        return `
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
        `;
    }

    /**
     * Zet event listeners in voor de knoppen in de wishlist, zoals "Add to Cart" en "Remove".
     */
    private setupEventListeners(): void {
        this.setupAddToCartListener();
        this.setupRemoveFromWishlistListener();
    }

    /**
     * Zet een event listener voor de knoppen om producten toe te voegen aan de winkelwagen.
     */
    private setupAddToCartListener(): void {
        const buttons: NodeListOf<Element> = this.shadowRoot?.querySelectorAll("[data-product-id]") || ({} as NodeListOf<Element>);
        buttons.forEach(button => {
            button.addEventListener("click", this.addToCartHandler.bind(this));
        });
    }

    /**
     * Handvat voor het toevoegen van een product aan de winkelwagen.
     * @param event Het klik-event voor de knop.
     */
    private addToCartHandler(event: Event): void {
        const productId: string | null = (event.target as HTMLElement).getAttribute("data-product-id");
        if (!productId) return;

        const cart: { productId: number; quantity: number }[] = this.loadCartFromSession();
        const existingItem: { productId: number; quantity: number } | undefined = cart.find(item => item.productId === Number(productId));

        if (existingItem) {
            existingItem.quantity += 1;
        }
        else {
            cart.push({ productId: Number(productId), quantity: 1 });
        }

        sessionStorage.setItem("cart", JSON.stringify(cart));
        showToast(this.shadowRoot, "Added to cart!");
    }

    /**
     * Zet een event listener voor de knoppen om producten uit de wishlist te verwijderen.
     */
    private setupRemoveFromWishlistListener(): void {
        const removeButtons: NodeListOf<Element> = this.shadowRoot?.querySelectorAll("[data-action='remove']") || ({} as NodeListOf<Element>);

        removeButtons.forEach(button => {
            button.addEventListener("click", this.removeFromWishlistHandler.bind(this));
        });
    }

    /**
     * Handvat voor het verwijderen van een product uit de wishlist.
     * @param event Het klik-event voor de knop.
     */
    private removeFromWishlistHandler(event: Event): void {
        const productIdStr: string | null = (event.target as HTMLElement).getAttribute("data-product-id");
        if (!productIdStr) return;

        const productId: number = Number(productIdStr);
        const wishlist: { productId: number; quantity: number }[] = this.loadWishlistFromSession();

        const updatedWishlist: { productId: number; quantity: number }[] = wishlist.filter(item => item.productId !== productId);
        sessionStorage.setItem("wishlist", JSON.stringify(updatedWishlist));

        this._wishlistProducts = this._wishlistProducts.filter(p => p.product_id !== productId);
        this.render();
        showToast(this.shadowRoot, "Removed from wishlist!");
    }

    /**
     * Laad de wishlist vanuit de sessie-opslag.
     * @returns De lijst van producten in de wishlist.
     */
    private loadWishlistFromSession(): { productId: number; quantity: number }[] {
        const wishlistRaw: string | null = sessionStorage.getItem("wishlist");
        return wishlistRaw ? JSON.parse(wishlistRaw) as { productId: number; quantity: number }[] : [];
    }

    /**
     * Laad de winkelwagen vanuit de sessie-opslag.
     * @returns De lijst van producten in de winkelwagen.
     */
    private loadCartFromSession(): { productId: number; quantity: number }[] {
        const cartRaw: string | null = sessionStorage.getItem("cart");
        return cartRaw ? JSON.parse(cartRaw) as { productId: number; quantity: number }[] : [];
    }
}

// Registreer het custom element voor de wishlist-pagina
window.customElements.define("webshop-page-wishlist", WishlistPageComponent);
