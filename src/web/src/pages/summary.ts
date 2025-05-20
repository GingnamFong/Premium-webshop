import "@web/components/NavigationComponent";
import "@web/components/WelcomeComponent";

import { html } from "@web/helpers/webComponents";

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
                        Order Summary page
                    </h1>

                    <p>
                        Dit is summary.html!
                    </p>
                </div>
            </div>
        `;

        this.shadowRoot.firstChild?.remove();
        this.shadowRoot.append(element);
    }
}

window.customElements.define("webshop-page-example", ExamplePageComponent);
