import "@web/components/NavigationComponent";
import "@web/components/WelcomeComponent";
import "@web/components/FooterComponent";
import { ProductService } from "@web/services/ProductService";
import { CartItem, Product, WishlistItem } from "@shared/types";
import { html } from "@web/helpers/webComponents";
import { toastStyle } from "@web/helpers/inline-css";
import { loadBootstrapSheet } from "@web/helpers/bootstrap";

/**
 * Component voor de wishlist pagina.
 * Haalt producten op uit sessionStorage.
 * Bevat productkaarten en functionaliteit
 * voor verwijderen van wishlist en toevoegen aan winkelwagen.
 */
class WishlistPageComponent extends HTMLElement {
    private _productService = new ProductService();
    private _wishlistProducts: Product[] = [];

    /**
     * Wordt aangeroepen wanneer het element aan de DOM wordt toegevoegd.
     * Laadt BootstrapCSS, haalt wishlist producten op en rendert de component.
     */
    public async connectedCallback(): Promise<void> {
        this.attachShadow({ mode: "open" });

        await this.loadBootstrapCSS();

        const wishlistRaw: string | null = sessionStorage.getItem("wishlist");
        const wishlist: WishlistItem[] = wishlistRaw ? JSON.parse(wishlistRaw) as WishlistItem[] : [];

        this._wishlistProducts = await Promise.all(
            wishlist.map(item => this._productService.getProduct(item.productId))
        );

        this.render();
        this.setupEventListeners();
    }

    /**
     * Rendert de volledige web layout
     */
    private render(): void {
        if (!this.shadowRoot) return;

        const element: HTMLElement = html`
        <div>
            <webshop-navigation></webshop-navigation>

            <main class="container py-5">
                ${this.renderBreadcrumbs()}           
                <h2 class="mb-4">My wishlist</h2>
                <div class="row g-4">
                    ${this.renderWishlist()}
                </div>
            </main>

            <webshop-footer></webshop-footer>
            <div id="toast" style="${toastStyle}"></div>            
        </div>
    `;

        this.shadowRoot.firstChild?.remove();
        this.shadowRoot.append(element);
    }

    /**
     * Rendert de HTML van de wishlist producten.
     *
     * @returns HTML-string van wishlist producten (of melding als lijst leeg is).
     */
    private renderWishlist(): string {
        if (this._wishlistProducts.length === 0) {
            return "<p>Your wishlist is empty.</p>";
        }

        return this._wishlistProducts.map(product => `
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
                    <div class="mt-auto d-flex gap-2 align-items-stretch">
                        <button class="btn btn-dark flex-grow-1 rounded-3" data-product-id="${product.product_id}" data-action="add-to-cart">Add to Cart</button>
                        <button class="btn btn-outline-secondary d-flex align-items-center justify-content-center rounded-3" style="width: 42px; height: 42px;" data-product-id="${product.product_id}" data-action="remove" title="Remove from Wishlist">
                            <img src="/assets/img/icons/trash.svg" style="width: 20px; height: 20px">
                        </button>
                    </div>
                </div>
            </div>
        `).join("");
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
                const cart: CartItem[] = cartRaw ? JSON.parse(cartRaw) as CartItem[] : [];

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
     * Voegt event listeners toe aan "Remove from Wishlist" knoppen.
     * Verwijdert items uit sessionStorage en rendert de pagina opnieuw.
     */
    private removeFromWishlist(): void {
        if (!this.shadowRoot) return;

        const removeButtons: NodeListOf<Element> = this.shadowRoot.querySelectorAll("[data-product-id][data-action='remove']");

        removeButtons.forEach(button => {
            button.addEventListener("click", () => {
                if (!(button instanceof HTMLElement)) return;

                const productId: string | null = button.getAttribute("data-product-id");
                if (!productId) return;

                // Haal de huidige wishlist op
                const wishlistRaw: string | null = sessionStorage.getItem("wishlist");
                const wishlist: WishlistItem[] = wishlistRaw ? JSON.parse(wishlistRaw) as WishlistItem[] : [];

                // Verwijder het item
                const updatedWishlist: WishlistItem[] = wishlist.filter(item => item.productId !== Number(productId));
                sessionStorage.setItem("wishlist", JSON.stringify(updatedWishlist));

                // Werk de UI bij
                this._wishlistProducts = this._wishlistProducts.filter(p => p.product_id !== Number(productId));

                this.render();
                this.setupEventListeners();
                this.showToast("Removed from wishlist!");
            });
        });
    }

    /**
     * Roept alle event listeners aan na rendering.
     */
    private setupEventListeners(): void {
        this.addToCart();
        this.removeFromWishlist();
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
     * Rendert breadcrumbs-navigatie.
     */
    private renderBreadcrumbs(): string {
        return `
            <nav class="mb-2">
                <small>
                    <a href="/" class="text-black text-decoration-none me-2">Home</a>
                    <span class="me-2">/</span>
                    <a href="#" class="text-black text-decoration-none">Wishlist</a>
                </small>
            </nav>  
        `;
    }
}

window.customElements.define("webshop-page-wishlist", WishlistPageComponent);
