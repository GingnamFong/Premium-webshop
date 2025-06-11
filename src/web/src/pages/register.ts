import { bootstrapSheetPromise } from "@web/components/BootstrapSheetLoader";
import "@web/components/NavigationComponent";
import "@web/components/WelcomeComponent";
import "@web/components/FooterComponent";

import { html } from "@web/helpers/webComponents";
import { UserService } from "@web/services/UserService";

interface ShadowRootWithAdopted extends ShadowRoot {
    adoptedStyleSheets: CSSStyleSheet[];
}

class RegisterPageComponent extends HTMLElement {
    private _userService: UserService = new UserService();

    public async connectedCallback(): Promise<void> {
        this.attachShadow({ mode: "open" });

        const root: ShadowRootWithAdopted = this.shadowRoot as ShadowRootWithAdopted;
        const sheet: CSSStyleSheet = await bootstrapSheetPromise;
        root.adoptedStyleSheets = [...root.adoptedStyleSheets, sheet];

        this.render();
    }

    private render(): void {
        if (!this.shadowRoot) return;

        const element: HTMLElement = html`
            <div>
                <webshop-navigation></webshop-navigation>

                <main>
                    <form class="container py-5" id="register-form">
                        <h2>Registreren</h2>
                        <input type="text" id="firstName" placeholder="Voornaam" required />
                        <input type="text" id="lastName" placeholder="Achternaam" required />
                        <input type="email" id="email" placeholder="E-mailadres" required />
                        <input type="password" id="password" placeholder="Wachtwoord" required />
                        <button type="submit">Registreer</button>
                        <div id="error" class="error"></div>
                    </form>
                </main>

                <webshop-footer></webshop-footer>
            </div>
        `;

        this.shadowRoot.firstChild?.remove();
        this.shadowRoot.append(element);

        this.shadowRoot.getElementById("register-form")?.addEventListener("submit", async e => {
            e.preventDefault();

            const firstName = (this.shadowRoot?.getElementById("firstName") as HTMLInputElement).value;
            const lastName = (this.shadowRoot?.getElementById("lastName") as HTMLInputElement).value;
            const email = (this.shadowRoot?.getElementById("email") as HTMLInputElement).value;
            const password = (this.shadowRoot?.getElementById("password") as HTMLInputElement).value;
            const errorLine = this.shadowRoot?.getElementById("error") as HTMLDivElement;

            try {
                await this._userService.register(firstName, lastName, email, password);
                window.alert("Registratie succesvol!");
                window.location.href = "/login"; // of direct naar dashboard
            }
            catch (error) {
                errorLine.textContent = (error as Error).message;
            }
        });
    }
}

window.customElements.define("webshop-page-register", RegisterPageComponent);
