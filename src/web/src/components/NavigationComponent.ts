import { html } from "@web/helpers/webComponents";
import { bootstrapSheetPromise } from "@web/components/BootstrapSheetLoader";
import { ShadowRootWithAdopted } from "@shared/types";

/**
 * Web component voor de navigatiebalk van de webshop.
 * Laadt en toont een navigatie met logo en iconen voor wishlist, winkelwagen en login.
 * Integreert Bootstrap CSS via adoptedStyleSheets.
 * @customElement webshop-navigation
 */
export class NavigationComponent extends HTMLElement {
    /**
     * Lifecycle callback die wordt aangeroepen wanneer het element in de DOM geplaatst wordt.
     * Initialiseert Shadow DOM, voegt Bootstrap stylesheet toe en rendert de navigatie.
     */
    public async connectedCallback(): Promise<void> {
        try {
            this.attachShadow({ mode: "open" });
            await this.loadBootstrapCSS();

            this.render();
        }
        catch (error) {
            console.error("Fout bij laden van Navigation Component:", error);
        }
    }

    /**
     * Render methode die de navigatie HTML in de Shadow DOM plaatst.
     */
    private render(): void {
        if (!this.shadowRoot) {
            return;
        }

        const element: HTMLElement = html`
            <nav class="navbar bg-white border-bottom py-3 shadow-sm">
                <div class="container d-flex justify-content-between align-items-center">
                    <!-- Logo -->
                    <a href="/"><span class="navbar-brand"><img src="/assets/img/gamehub-logo.svg" alt="Gamehub Logo"></span></a>

                    <!-- Icons Right -->
                    <div class="d-flex gap-3 ms-auto">
                        <a href="/wishlist" class="text-dark"><img src="/assets/img/icons/heart.svg" alt="Wishlist"></a>
                        <!-- <a href="/products.html" class="text-dark"><i class="bi bi-heart fs-5">Products</i></a> -->
                        <a href="/cart.html" class="text-dark"><img src="/assets/img/icons/cart.svg" alt="Cart"></a>
                        <a href="/login.html" class="text-dark"><img src="/assets/img/icons/account.svg" alt="Login"></a>
                    </div>
                </div>
            </nav>
        `;

        this.shadowRoot.firstChild?.remove();
        this.shadowRoot.append(element);
    }

    /**
     * Laadt de Bootstrap CSS in de Shadow DOM.
     */
    private async loadBootstrapCSS(): Promise<void> {
        const root: ShadowRoot = this.shadowRoot as ShadowRoot;
        const sheet: CSSStyleSheet = await loadBootstrapSheet();
        root.adoptedStyleSheets = [...root.adoptedStyleSheets, sheet];
    }
}

window.customElements.define("webshop-navigation", NavigationComponent);
