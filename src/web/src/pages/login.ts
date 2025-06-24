import { toastStyle } from "@web/helpers/inline-css";
import { loadBootstrapSheet } from "@web/helpers/bootstrap";
import "@web/components/NavigationComponent";
import "@web/components/WelcomeComponent";
import "@web/components/FooterComponent";
import { html } from "@web/helpers/webComponents";
import { UserService } from "@web/services/UserService";

/**
 * Component voor de Login pagina
 * Laadt de DOM en form input events
 */
class LoginPageComponent extends HTMLElement {
    private _userService: UserService = new UserService();

    /**
     * Wordt aangeroepen wanneer het element aan de DOM wordt toegevoegd.
     * Laadt Bootstrap CSS en rendert de component.
     *
     * @returns {Promise<void>} Een Promise die resolved als alles geladen en gerenderd is.
     */
    public async connectedCallback(): Promise<void> {
        try {
            this.attachShadow({ mode: "open" });

            await this.loadBootstrapCSS();
            this.render();
        }
        catch (error) {
            console.error("Fout bij laden van login pagina:", error);
            this.showToast("Er is iets misgegaan tijdens het laden.");
        }
    }

    /**
     * Rendert de volledige web layout met de event listeners.
     */
    private render(): void {
        if (!this.shadowRoot) return;

        const element: HTMLElement = html`
            <div class="vh-100">
                <webshop-navigation></webshop-navigation>

                ${this.renderLoginHTML()}
                
                <webshop-footer></webshop-footer>

                <div id="toast" style="${toastStyle}"></div>     
            </div>
        `;

        this.shadowRoot.firstChild?.remove();
        this.shadowRoot.append(element);

        this.loginFormHandler();
    }

    /**
     * Rendert de HTML voor het loginformulier.
     */
    private renderLoginHTML(): string {
        return `
                <main>
                    <div class="d-flex align-items-center justify-content-center bg-light">
                        <div class="container-fluid">
                            <div class="row h-100">
                            
                            <!-- Formulier (linkerkant) -->
                            <div class="col-md-6 d-flex align-items-center justify-content-center bg-light py-5">
                                <div class="w-75">
                                    <h2 class="mb-3">Welcome back</h2>
                                    <p class="text-muted mb-4">Log in to continue where you left off — all your games, always within reach.</p>

                                    <form id="login-form">
                                        <div class="mb-3">
                                            <label for="email" class="form-label">Email*</label>
                                            <input type="email" class="form-control" id="email" required>
                                        </div>
                                        <div class="mb-3">
                                            <label for="password" class="form-label">Password*</label>
                                            <input type="password" class="form-control" id="password" required>
                                        </div>                                  
                                        <div class="d-flex justify-content-between mb-3">
                                            <a href="#" class="small">Forgot password?</a>
                                            <span class="small text-muted">* Mandatory fields</span>
                                        </div>
                                        <button type="submit" class="btn btn-dark w-100 mb-3">Sign In</button>
                                        <div id="error" class="error"></div>
                                        <p>Don't have an account?<br><a href="/register" class="text-muted">Create an account</a>.</p>
                                    </form>
                                </div>
                            </div>
                            
                            <!-- Afbeelding (rechterkant) -->
                                <div class="col-md-6 d-none d-md-block p-0 position-relative">
                                    <div 
                                        class="h-100 w-100" 
                                        style="
                                        background-image: linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), 
                                                            url('assets/img/zelda-banner.webp');
                                        background-size: cover;
                                        background-position: center;
                                        ">
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>   
                </main>     
        `;
    }

    /**
     * Verwerkt het inlogformulier.
     * Haalt e-mail en wachtwoord op, en voert loginpoging uit.
     * Toont foutmelding of leidt gebruiker om bij succes.
     */
    private loginFormHandler(): void {
        this.shadowRoot?.getElementById("login-form")?.addEventListener("submit", async e => {
            e.preventDefault();

            const email: string = (this.shadowRoot?.getElementById("email") as HTMLInputElement).value;
            const password: string = (this.shadowRoot?.getElementById("password") as HTMLInputElement).value;
            const errorLine: HTMLDivElement = this.shadowRoot?.getElementById("error") as HTMLDivElement;

            try {
                await this._userService.login(email, password);
                this.showToast("Welcome back!");

                setTimeout(() => {
                    window.location.href = "/";
                }, 1000);
            }
            catch (error) {
                errorLine.textContent = (error as Error).message;
            }
        });
    }

    /**
     * Toont (tijdelijk) een toastbericht.
     * @param message - De message die je wilt tonen.
     *
     * @example
     * this.showToast("Product is toegevoegd aan uw winkelwagen!")
     */
    private showToast(message: string): void {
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
     * Laadt de Bootstrap CSS in de Shadow DOM.
     */
    private async loadBootstrapCSS(): Promise<void> {
        const root: ShadowRoot = this.shadowRoot as ShadowRoot;
        const sheet: CSSStyleSheet = await loadBootstrapSheet();
        root.adoptedStyleSheets = [...root.adoptedStyleSheets, sheet];
    }
}

window.customElements.define("webshop-page-login", LoginPageComponent);
