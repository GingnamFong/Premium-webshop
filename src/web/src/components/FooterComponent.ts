import { html } from "@web/helpers/webComponents";
import { bootstrapSheetPromise } from "@web/components/BootstrapSheetLoader";
import { ShadowRootWithAdopted } from "@shared/types";

/**
 * Web component voor de footer van de webshop.
 * Zorgt voor het laden van Bootstrap stijlen en het renderen van
 * de footersectie met links en een logo.
 * @customElement webshop-footer
 */
export class FooterComponent extends HTMLElement {
    /**
     * Lifecycle callback, wordt aangeroepen als het element aan de DOM wordt toegevoegd.
     * Initialiseert de Shadow DOM, voegt Bootstrap CSS toe en rendert de footer.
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
     * Render methode die de HTML-structuur van de footer opbouwt
     * en in de Shadow DOM plaatst.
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
                            <img src="/assets/img/gamehub-logo.svg" alt="GameHub Logo">
                        </div>
                    </div>
                </div>
            </footer>
        `;

        // Verwijder de oude content (indien aanwezig) en voeg de nieuwe toe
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
