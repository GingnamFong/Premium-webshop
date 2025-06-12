import { html } from "@web/helpers/webComponents";
import { bootstrapSheetPromise } from "@web/components/BootstrapSheetLoader";

interface ShadowRootWithAdopted extends ShadowRoot {
    adoptedStyleSheets: CSSStyleSheet[];
}

export class NavigationComponent extends HTMLElement {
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
            <nav class="navbar bg-white border-bottom py-3 shadow-sm">
                <div class="container d-flex justify-content-between align-items-center">
                    <!-- Logo -->
                    <a href="/"><span class="navbar-brand"><img src="/assets/img/gamehub-logo.svg"></span></a>

                    <!-- Icons Right -->
                    <div class="d-flex gap-3 ms-auto">
                        <a href="/wishlist" class="text-dark"><img src="/assets/img/icons/heart.svg"></a>
                        <!-- <a href="/products.html" class="text-dark"><i class="bi bi-heart fs-5">Products</i></a> -->
                        <a href="/cart.html" class="text-dark"><img src="/assets/img/icons/cart.svg"></a>
                        <a href="/login.html" class="text-dark"><img src="/assets/img/icons/account.svg"></a>
                    </div>
                </div>
            </nav>
        `;

        this.shadowRoot.firstChild?.remove();
        this.shadowRoot.append(element);
    }
}

window.customElements.define("webshop-navigation", NavigationComponent);
