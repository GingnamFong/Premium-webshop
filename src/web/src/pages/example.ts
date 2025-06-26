import "@web/components/NavigationComponent";
import "@web/components/WelcomeComponent";

import { html } from "@web/helpers/webComponents";

/**
 * Welkomstpagina component voor de LucaStars Webshop.
 * Deze pagina verwelkomt de gebruiker bij de webshop.
 * @customElement webshop-page-welcome
 */
class WelcomePageComponent extends HTMLElement {
    public connectedCallback(): void {
        this.attachShadow({ mode: "open" });

        this.render();
    }

    private render(): void {
        if (!this.shadowRoot) {
            return;
        }

        const element: HTMLElement = html`
            <div>
                <webshop-navigation></webshop-navigation> <!-- Navigatie component -->

                <div>
                    <h1>
                        Welkom bij de LucaStars Webshop!
                    </h1>

                    <p>
                        Dit is de welkomstpagina van de webshop.
                    </p>
                </div>
            </div>
        `;

        this.shadowRoot.firstChild?.remove();
        this.shadowRoot.append(element);
    }
}

// Definieer het custom element voor de welkomstpagina
window.customElements.define("webshop-page-welcome", WelcomePageComponent);
