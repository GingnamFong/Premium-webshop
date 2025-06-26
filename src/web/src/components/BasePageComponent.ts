import { html } from "@web/helpers/webComponents";
import { loadBootstrapSheet } from "@web/helpers/bootstrap";

export class BasePageComponent extends HTMLElement {
    /**
     * Laadt de Bootstrap CSS in de Shadow DOM.
     */
    protected async loadBootstrapCSS(): Promise<void> {
        const root: ShadowRoot = this.shadowRoot as ShadowRoot;
        const sheet: CSSStyleSheet = await loadBootstrapSheet();
        root.adoptedStyleSheets = [...root.adoptedStyleSheets, sheet];
    }

    /**
     * Toont (tijdelijk) een toastbericht.
     * @param message - De message die je wilt tonen.
     *
     * @example
     * this.showToast("Product is toegevoegd aan uw winkelwagen!")
     */
    protected showToast(message: string): void {
        if (!this.shadowRoot) return;

        const toast: HTMLElement | null = this.shadowRoot.querySelector("#toast");
        if (!toast) return;

        toast.textContent = message;
        toast.style.opacity = "1";

        setTimeout(() => {
            toast.style.opacity = "0";
        }, 3000);
    }

    /**
     * Rendert een eenvoudige foutmelding in de UI.
     */
    protected renderError(message: string = "Er is iets misgegaan tijdens het laden. Wij zijn er mee bezig!"): void {
        if (!this.shadowRoot) return;

        const errorHTML: HTMLElement = html`
            <div class="vh-100 d-flex justify-content-center align-items-center">
                <div class="text-center">
                    <h2>Fout bij laden</h2>
                    <p>${message}</p>
                    <a href="/" class="btn btn-dark mt-3">Terug naar home</a>
                </div>
            </div>
        `;

        this.shadowRoot.append(errorHTML);
    }
}
