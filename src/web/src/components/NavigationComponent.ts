import { html } from "@web/helpers/webComponents";
import { loadBootstrapSheet } from "@web/helpers/bootstrap";

/**
 * Een custom component dat de navigatiebalk van de webshop weergeeft.
 *
 * Bij het toevoegen aan de DOM:
 * - Wordt Bootstrap CSS geladen in de Shadow DOM
 * - Wordt de nav HTML gerenderd
 *
 * @example
 * <webshop-navigation></webshop-navigation>
 */
export class NavigationComponent extends HTMLElement {
    /**
     * Wordt aangeroepen wanneer het element aan de DOM wordt toegevoegd.
     * Laadt Bootstrap CSS en rendert de component.
     *
     * @returns {Promise<void>} Een Promise die resolved als alles geladen en gerenderd is.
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
     * Rendert de navigatiebalk
     */
    private render(): void {
        if (!this.shadowRoot) {
            return;
        }

        const element: HTMLElement = html`
            <nav class="navbar bg-white border-bottom py-3 shadow-sm">
                <div class="container d-flex justify-content-between align-items-center">
                    <!-- Logo -->
                    <a href="/"><span class="navbar-brand"><img src="/assets/img/gamehub-logo.svg"></span></a>

                    <!-- Icons Right -->
                    <div class="d-flex gap-3 ms-auto">
                        <a href="/wishlist" class="text-dark"><img src="/assets/img/icons/heart.svg"></a>
                        <a href="/cart.html" class="text-dark"><img src="/assets/img/icons/cart.svg"></a>
                        <a href="/login.html" class="text-dark"><img src="/assets/img/icons/account.svg"></a>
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
