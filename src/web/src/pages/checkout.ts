import "@web/components/NavigationComponent";
import "@web/components/WelcomeComponent";

import { html } from "@web/helpers/webComponents";

/**
 * Checkout pagina component.
 * Toont de checkout-omgeving en gerelateerde informatie.
 * @customElement webshop-page-checkout
 */
class CheckoutPageComponent extends HTMLElement {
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
                <webshop-navigation></webshop-navigation> <!-- Navigatie tonen -->

                <div>
                    <h1>
                        Checkout page
                    </h1>

                    <p>
                        Dit is de checkout-pagina!
                    </p>
                </div>
            </div>
        `;

        this.shadowRoot.firstChild?.remove();
        this.shadowRoot.append(element);
    }
}

// Definieer het custom element voor de checkoutpagina
window.customElements.define("webshop-page-checkout", CheckoutPageComponent);
