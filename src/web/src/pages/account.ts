import "@web/components/NavigationComponent";
import "@web/components/WelcomeComponent";

import { html } from "@web/helpers/webComponents";

/**
 * Voorbeeldpagina component met navigatie en content.
 * Toont een simpele accountpagina met een navigatiebalk erboven.
 * @customElement webshop-page-example
 */
class ExamplePageComponent extends HTMLElement {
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
                <webshop-navigation></webshop-navigation>

                <div>
                    <h1>
                        Account page
                    </h1>

                    <p>
                        Dit is account.html!
                    </p>
                </div>
            </div>
        `;

        this.shadowRoot.firstChild?.remove();
        this.shadowRoot.append(element);
    }
}

window.customElements.define("webshop-page-example", ExamplePageComponent);
