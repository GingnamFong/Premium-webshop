import { bootstrapSheetPromise } from "@web/components/BootstrapSheetLoader";
import "@web/components/NavigationComponent";
import "@web/components/WelcomeComponent";
import "@web/components/FooterComponent";

import { html } from "@web/helpers/webComponents";
import { UserService } from "@web/services/UserService";
import { showToast } from "@web/utilities/showToastUtils";
import { ShadowRootWithAdopted } from "@shared/types";

/**
 * LoginPageComponent is een custom HTML element voor de loginpagina van de webshop.
 * Het bevat de loginfunctionaliteit, formulierverwerking, en het afhandelen van fouten bij het inloggen.
 */
class LoginPageComponent extends HTMLElement {
    /** De user service waarmee inlog- en registratieverzoeken worden afgehandeld. */
    private _userService: UserService = new UserService();

    /**
     * De verbonden callback wordt uitgevoerd wanneer het custom element in de DOM wordt ingevoegd.
     * Het laadt de stylesheets en rendert het component.
     */
    public async connectedCallback(): Promise<void> {
        // Attach shadow DOM in "open" mode zodat externe code (zoals devtools of testtools) toegang heeft tot de shadowRoot.
        // Dit maakt debugging en testen eenvoudiger.
        this.attachShadow({ mode: "open" });

        // De shadow root laat ons HTML-code maken of aanpassen in een typescript bestand
        const root: ShadowRootWithAdopted = this.shadowRoot as ShadowRootWithAdopted;
        const sheet: CSSStyleSheet = await bootstrapSheetPromise;
        root.adoptedStyleSheets = [...root.adoptedStyleSheets, sheet];

        this.render();
        this.initializeForm();
    }

    /**
     * Render de HTML van de loginpagina.
     * Dit omvat de navigatie, het loginformulier, de footer en de toast.
     * @returns {string} De HTML-string voor het loginformulier.
     */
    private render(): void {
        const element: HTMLElement = html`
        <div class="vh-100">
            <webshop-navigation></webshop-navigation>

            ${this.renderLoginHTML()}
            
            <webshop-footer></webshop-footer>

            <div id="toast" style="..."></div>     
        </div>
    `;

        // Vervang de oude inhoud door de nieuwe
        this.shadowRoot?.firstChild?.remove();
        this.shadowRoot?.append(element);
    }

    /**
     * Render het HTML van het loginformulier.
     * @returns {string} De HTML van het loginformulier.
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
                                <div class="h-100 w-100" style="background-image: linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('assets/img/zelda-banner.webp'); background-size: cover;"></div>
                            </div>
                        </div>
                    </div>
                </div>   
            </main>     
        `;
    }

    /**
     * Initialiseer de event listener voor het loginformulier.
     * Verbind de "submit" actie met de handleLoginSubmit functie.
     */
    private initializeForm(): void {
        this.shadowRoot?.getElementById("login-form")?.addEventListener("submit", e => this.handleLoginSubmit(e));
    }

    /**
     * Verwerkt de formulierinzending bij het inloggen.
     * Dit bevat het ophalen van formuliergegevens, het aanroepen van de loginservice,
     * en het afhandelen van eventuele fouten bij het inloggen.
     * @param e - Het submit event van het formulier.
     */
    private async handleLoginSubmit(e: Event): Promise<void> {
        e.preventDefault();

        // Haal de formulierwaarden op.
        const email: string = (this.shadowRoot?.getElementById("email") as HTMLInputElement).value;
        const password: string = (this.shadowRoot?.getElementById("password") as HTMLInputElement).value;

        try {
            // Probeer in te loggen via de UserService.
            await this._userService.login(email, password);
            showToast(this.shadowRoot, "Welcome back!");

            // Na succesvol inloggen, redirect naar de homepagina.
            setTimeout(() => {
                window.location.href = "/";
            }, 1000);
        }
        catch (error) {
            // Foutafhandeling bij inloggen.
            this.handleLoginError(error as Error);
        }
    }

    /**
     * Behandelt loginfouten door het foutbericht weer te geven in de UI.
     * @param error - De fout die is opgetreden bij het inloggen.
     */
    private handleLoginError(error: Error): void {
        const errorLine: HTMLDivElement = this.shadowRoot?.getElementById("error") as HTMLDivElement;
        errorLine.textContent = error.message;
    }
}

// Definieer het custom element voor de loginpagina.
window.customElements.define("webshop-page-login", LoginPageComponent);
