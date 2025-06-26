import "@web/components/NavigationComponent";
import "@web/components/WelcomeComponent";
import "@web/components/HomepageComponent";
import "@web/components/FooterComponent";

import { html } from "@web/helpers/webComponents";
import { bootstrapSheetPromise } from "@web/components/BootstrapSheetLoader";
import { ShadowRootWithAdopted } from "@shared/types";

/**
 * Indexpagina van de LucaStars Webshop.
 * Deze pagina toont de homepage component en andere essentiële onderdelen zoals navigatie en footer.
 * @customElement webshop-page-index
 */
export class IndexPageComponent extends HTMLElement {
    public async connectedCallback(): Promise<void> {
        this.attachShadow({ mode: "open" });

        // Laad en pas de stylesheet toe
        const root: ShadowRootWithAdopted = this.shadowRoot as ShadowRootWithAdopted;
        const sheet: CSSStyleSheet = await bootstrapSheetPromise;
        root.adoptedStyleSheets = [...root.adoptedStyleSheets, sheet];

        this.render();
    }

    private render(): void {
        if (!this.shadowRoot) {
            return;
        }

        // Maak de pagina met de benodigde componenten
        const element: HTMLElement = html`
            <div>
                <!-- Navigatie component -->
                <webshop-navigation></webshop-navigation>

                <!-- Hoofdpagina component -->
                <webshop-homepage></webshop-homepage>

                <!-- Footer component -->
                <webshop-footer></webshop-footer>
            </div>
        `;

        // Voeg de inhoud toe aan de shadow DOM
        this.shadowRoot.firstChild?.remove();
        this.shadowRoot.append(element);
    }
}

// Definieer het custom element voor de indexpagina
window.customElements.define("webshop-page-index", IndexPageComponent);
