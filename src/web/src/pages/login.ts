import { Product } from "@shared/types";
import { bootstrapSheetPromise } from "@web/components/BootstrapSheetLoader";
import "@web/components/NavigationComponent";
import "@web/components/WelcomeComponent";
import "@web/components/FooterComponent";

import { html } from "@web/helpers/webComponents";
import { UserService } from "@web/services/UserService";

interface ShadowRootWithAdopted extends ShadowRoot {
    adoptedStyleSheets: CSSStyleSheet[];
}

class LoginPageComponent extends HTMLElement {
    private _userService: UserService = new UserService();

    public async connectedCallback(): Promise<void> {
        this.attachShadow({ mode: "open" });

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
            <div>
                <webshop-navigation></webshop-navigation>

                <main>
                    <form class="container py-5" id="login-form">
                        <h2>Login</h2>
                        <input type="email" id="email" placeholder="Email" required />
                        <input type="password" id="password" placeholder="Password" required />
                        <button type="submit">Login</button>
                        <div id="error" class="error"></div>

                        <a href="/register">Registreren?</a>
                    </form>
                </main>

                <webshop-footer></webshop-footer>
            </div>
        `;

        this.shadowRoot.firstChild?.remove();
        this.shadowRoot.append(element);

        this.shadowRoot.getElementById("login-form")?.addEventListener("submit", async e => {
            e.preventDefault();

            const email: string = (this.shadowRoot?.getElementById("email") as HTMLInputElement).value;
            const password: string = (this.shadowRoot?.getElementById("password") as HTMLInputElement).value;
            const errorLine: HTMLDivElement = this.shadowRoot?.getElementById("error") as HTMLDivElement;

            try {
                await this._userService.login(email, password);
                window.location.href = "/";
                window.alert("Login succesvol!");
            }
            catch (error) {
                errorLine.textContent = (error as Error).message;
            }
        });
    }
}

window.customElements.define("webshop-page-login", LoginPageComponent);
