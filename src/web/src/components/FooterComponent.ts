import { html } from "@web/helpers/webComponents";
import { loadBootstrapSheet } from "@web/helpers/bootstrap";

/**
 * Een custom component dat de footer van de webshop weergeeft.
 *
 * Bij het toevoegen aan de DOM:
 * - Wordt Bootstrap CSS geladen in de Shadow DOM
 * - Wordt de nav footer gerenderd
 *
 * @example
 * <webshop-footer></webshop-footer>
 */
export class FooterComponent extends HTMLElement {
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
     * Rendert de footer
     */
    private render(): void {
        if (!this.shadowRoot) {
            return;
        }

        const element: HTMLElement = html`
            <footer class="bg-white border-top py-4">
            <div class="container">
                <div class="row justify-content-between text-center text-md-start">

                <!-- Linkerkant -->
                <div class="col-md-4 mb-3 mb-md-0 d-flex justify-content-center justify-content-md-start gap-3">
                    <a href="#" class="text-dark text-decoration-none">All Games</a>
                    <a href="#" class="text-dark text-decoration-none">Exclusive</a>
                </div>

                <!-- Rechterkant -->
                <div class="col-md-4 mb-3 mb-md-0 d-flex justify-content-center justify-content-md-end gap-3">
                    <a href="#" class="text-dark text-decoration-none">Legal & Privacy</a>
                    <a href="#" class="text-dark text-decoration-none">Terms & Service</a>
                </div>

                </div>

                <!-- Middenonder: gamehub -->
                <div class="row mt-3">
                <div class="col text-center">
                    <img src="/assets/img/gamehub-logo.svg">
                </div>
                </div>
            </div>
            </footer>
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

window.customElements.define("webshop-footer", FooterComponent);
