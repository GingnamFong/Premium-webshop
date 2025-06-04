import { Product } from "@shared/types";
import { bootstrapSheetPromise } from "@web/components/BootstrapSheetLoader";
import "@web/components/NavigationComponent";
import "@web/components/WelcomeComponent";
import "@web/components/FooterComponent";

import { html } from "@web/helpers/webComponents";
import { WishlistService } from "@web/services/WishlistService";

interface ShadowRootWithAdopted extends ShadowRoot {
    adoptedStyleSheets: CSSStyleSheet[];
}

class WishlistPageComponent extends HTMLElement {
    private _wishlistService = new WishlistService();

    public async connectedCallback(): Promise<void> {
        this.attachShadow({ mode: "open" });

        const root: ShadowRootWithAdopted = this.shadowRoot as ShadowRootWithAdopted;
        const sheet: CSSStyleSheet = await bootstrapSheetPromise;
        root.adoptedStyleSheets = [...root.adoptedStyleSheets, sheet];

        const userId: number = 1;
        const wishlist = await this._wishlistService.getUserWishlistProducts(userId);

        this.render();
    }

    private render(): void {
        if (!this.shadowRoot) {
            return;
        }

        const element: HTMLElement = html`
            <div>
                <webshop-navigation></webshop-navigation>

                

                <webshop-footer></webshop-footer>
            </div>
        `;

        this.shadowRoot.firstChild?.remove();
        this.shadowRoot.append(element);
    }
}

window.customElements.define("webshop-page-wishlist", WishlistPageComponent);
