import "@web/components/NavigationComponent";
import "@web/components/WelcomeComponent";
import "@web/components/FooterComponent";
import "@web/components/CartComponent";

import { html } from "@web/helpers/webComponents";

/**
 * Winkelwagenpagina component.
 * Toont de winkelwagen en de bijbehorende inhoud.
 * @customElement webshop-page-cart
 */
class CartPageComponent extends HTMLElement {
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
                <webshop-cart></webshop-cart>  <!-- Hier wordt de winkelwagen getoond -->
            </div>
        `;

        this.shadowRoot.firstChild?.remove();
        this.shadowRoot.append(element);
    }
}

window.customElements.define("webshop-page-cart", CartPageComponent);
