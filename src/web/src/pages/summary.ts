import "@web/components/NavigationComponent";
import "@web/components/WelcomeComponent";

import { html } from "@web/helpers/webComponents";

/**
 * ExamplePageComponent is een custom HTML element dat een voorbeeldpagina toont.
 * Deze pagina toont een order samenvatting en gebruikt een navigation component.
 */
class ExamplePageComponent extends HTMLElement {
    /**
     * Callback functie wanneer het component aan de DOM wordt toegevoegd.
     * Het koppelt een Shadow DOM en rendert de HTML van de pagina.
     */
    public connectedCallback(): void {
        this.attachShadow({ mode: "open" });

        this.render();
    }

    /**
     * Render de HTML voor de pagina, inclusief een navigatie en een order samenvatting.
     * Als de Shadow DOM nog niet is gekoppeld, stopt het proces.
     */
    private render(): void {
        // Controleer of de ShadowRoot bestaat
        if (!this.shadowRoot) {
            return;
        }

        // Creëer het HTML-element voor de pagina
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

        // Verwijder het oude element uit de ShadowRoot, indien aanwezig
        this.shadowRoot.firstChild?.remove();
        // Voeg het nieuwe element toe aan de ShadowRoot
        this.shadowRoot.append(element);
    }
}

// Registreer het custom element voor de pagina
window.customElements.define("webshop-page-example", ExamplePageComponent);
