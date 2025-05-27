import { html } from "@web/helpers/webComponents";
import { bootstrapSheetPromise } from "@web/components/BootstrapSheetLoader";

interface ShadowRootWithAdopted extends ShadowRoot {
    adoptedStyleSheets: CSSStyleSheet[];
}

export class FooterComponent extends HTMLElement {
    public async connectedCallback(): Promise<void> {
        if (!this.shadowRoot) {
            this.attachShadow({ mode: "open" });
        }

        const root: ShadowRootWithAdopted = this.shadowRoot as ShadowRootWithAdopted;
        const sheet: CSSStyleSheet = await bootstrapSheetPromise;
        root.adoptedStyleSheets = [...root.adoptedStyleSheets, sheet];

        this.render();
    }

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
}

window.customElements.define("webshop-footer", FooterComponent);
