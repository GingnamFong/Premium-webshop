import { bootstrapSheetPromise } from "@web/components/BootstrapSheetLoader";
import "@web/components/NavigationComponent";
import "@web/components/WelcomeComponent";
import "@web/components/FooterComponent";

import { html } from "@web/helpers/webComponents";
import { UserService } from "@web/services/UserService";
import { showToast } from "@web/utilities/showToastUtils";
import { ShadowRootWithAdopted } from "@shared/types";

/**
 * RegisterPageComponent is een custom HTML element dat een registratiepagina voor gebruikers toont.
 * Het bevat een formulier voor het aanmaken van een account, en toont foutmeldingen en succesberichten.
 */
class RegisterPageComponent extends HTMLElement {
    /** Service voor het registreren van gebruikers. */
    private _userService: UserService = new UserService();

    /**
     * Callback functie wanneer het component aan de DOM wordt toegevoegd.
     * Deze functie rendert de pagina, stelt het formulier in en voegt event listeners toe.
     */
    public async connectedCallback(): Promise<void> {
        this.attachShadow({ mode: "open" });

        const root: ShadowRootWithAdopted = this.shadowRoot as ShadowRootWithAdopted;
        const sheet: CSSStyleSheet = await bootstrapSheetPromise;
        root.adoptedStyleSheets = [...root.adoptedStyleSheets, sheet];

        this.render();
    }

    /**
     * Render de volledige HTML van de registratiepagina.
     * Dit omvat de header, het formulier, de footer, een afbeelding en een toastmelding.
     */
    private render(): void {
        if (!this.shadowRoot) return;

        const element: HTMLElement = html`
            <div class="vh-100">
                ${this.renderHeader()}
                ${this.renderForm()}
                ${this.renderFooter()}
                ${this.renderImageSection()}
                ${this.renderToast()}
            </div>
        `;

        this.shadowRoot.firstChild?.remove();
        this.shadowRoot.append(element);

        this.setupFormListener();
    }

    /**
     * Render de header van de pagina.
     * @returns {string} HTML voor de header.
     */
    private renderHeader(): string {
        return `
            <webshop-navigation></webshop-navigation>
        `;
    }

    /**
     * Render de footer van de pagina.
     * @returns {string} HTML voor de footer.
     */
    private renderFooter(): string {
        return `
            <webshop-footer></webshop-footer>
        `;
    }

    /**
     * Render het registratieformulier.
     * @returns {string} HTML voor het formulier.
     */
    private renderForm(): string {
        return `
            <main>
                <div class="d-flex align-items-center justify-content-center bg-light">
                    <div class="container-fluid">
                        <div class="row h-100">
                            <div class="col-md-6 d-flex align-items-center justify-content-center bg-light py-5">
                                <div class="w-75">
                                    <h2 class="mb-3">Create an account</h2>
                                    <p class="text-muted mb-4">It takes less than a minute to join — secure, private, and completely free.</p>

                                    <form id="register-form">
                                        <div class="mb-3">
                                            <label for="email" class="form-label">Email*</label>
                                            <input type="email" class="form-control" id="email" required>
                                        </div>
                                        <div class="mb-3">
                                            <label for="password" class="form-label">Password*</label>
                                            <input type="password" class="form-control" id="password" required>
                                        </div>
                                        <div class="row">
                                            <div class="col-md-6 mb-3">
                                                <label for="firstName" class="form-label">First Name*</label>
                                                <input type="text" class="form-control" id="firstName" required>
                                            </div>
                                            <div class="col-md-6 mb-3">
                                                <label for="lastName" class="form-label">Last Name*</label>
                                                <input type="text" class="form-control" id="lastName" required>
                                            </div>
                                        </div>                                    
                                        <div class="d-flex justify-content-between mb-3 align-items-end">
                                            <span class="small text-muted">* Mandatory fields</span>
                                        </div>
                                        <button type="submit" class="btn btn-dark w-100 mb-3">Continue</button>
                                        <div id="error" class="error"></div>
                                        <p>Already have an account?<br><a href="/login" class="text-muted">Log in here</a>.</p>
                                    </form>
                                </div>
                            </div>
                            
                            <div class="col-md-6 d-none d-md-block p-0 position-relative">
                                <div 
                                    class="h-100 w-100" 
                                    style="background-image: linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), 
                                                    url('assets/img/gta-banner.jpg');
                                    background-size: cover;
                                    background-position: center;">
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>        
        `;
    }

    /**
     * Render de afbeelding sectie (alleen zichtbaar op grotere schermen).
     * @returns {string} HTML voor de afbeelding sectie.
     */
    private renderImageSection(): string {
        return `
            <div class="col-md-6 d-none d-md-block p-0 position-relative">
                <div 
                    class="h-100 w-100" 
                    style="background-image: linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), 
                                    url('assets/img/gta-banner.jpg');
                    background-size: cover;
                    background-position: center;">
                </div>
            </div>
        `;
    }

    /**
     * Render de toastmelding die verschijnt bij succes of fout.
     * @returns {HTMLElement} Het toast-element.
     */
    private renderToast(): HTMLElement {
        const toast: HTMLDivElement = document.createElement("div");
        toast.id = "toast";
        toast.style.cssText = this.getToastStyles();
        return toast;
    }

    /**
     * Geeft de stijlen voor de toastmelding.
     * @returns {string} De CSS-stijlen voor de toast.
     */
    private getToastStyles(): string {
        return `
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            background-color: #ffffff;
            color: #212529;
            padding: 12px 20px;
            border-radius: 8px;
            border: 1px solid #212529;
            box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
            opacity: 0;
            transition: opacity 0.3s ease-in-out;
            z-index: 9999;
            pointer-events: none;
        `;
    }

    /**
     * Laat een toastmelding zien.
     * @param message {string} Het bericht dat getoond moet worden.
     */
    private showToastMessage(message: string): void {
        showToast(this.shadowRoot, message);
    }

    /**
     * Zet een event listener op het registratieformulier om het formulier te verwerken bij verzending.
     */
    private setupFormListener(): void {
        const form: HTMLFormElement = this.shadowRoot?.getElementById("register-form") as HTMLFormElement;
        form.addEventListener("submit", async e => {
            e.preventDefault();
            await this.handleRegisterFormSubmission();
        });
    }

    /**
     * Verwerkt de registratie van de gebruiker.
     * Voert validatie uit, stuurt de registratiegegevens naar de server en toont een toastmelding.
     */
    private async handleRegisterFormSubmission(): Promise<void> {
        // Eerst validatie uitvoeren
        if (!this.validateFormInputs()) {
            const errorLine: HTMLDivElement = this.shadowRoot?.getElementById("error") as HTMLDivElement;
            errorLine.textContent = "All fields are required!";
            return;
        }

        const firstName: string = (this.shadowRoot?.getElementById("firstName") as HTMLInputElement).value;
        const lastName: string = (this.shadowRoot?.getElementById("lastName") as HTMLInputElement).value;
        const email: string = (this.shadowRoot?.getElementById("email") as HTMLInputElement).value;
        const password: string = (this.shadowRoot?.getElementById("password") as HTMLInputElement).value;

        try {
            await this._userService.register(firstName, lastName, email, password);
            this.showToastMessage("Account created!");
            setTimeout(() => {
                window.location.href = "/login";
            }, 1000);
        }
        catch (error) {
            // Type-guard om 'error' veilig als Error te behandelen
            const errorLine: HTMLDivElement = this.shadowRoot?.getElementById("error") as HTMLDivElement;
            if (error instanceof Error) {
                errorLine.textContent = error.message;
            }
            else {
                errorLine.textContent = "An unknown error occurred.";
            }
        }
    }

    /**
     * Valideert de invoer van het formulier.
     * Controleert of alle verplichte velden zijn ingevuld en of de invoer voldoet aan de verwachte formaten.
     * @returns {boolean} True als de validatie slaagt, anders False.
     */
    private validateFormInputs(): boolean {
        const email: string = (this.shadowRoot?.getElementById("email") as HTMLInputElement).value;
        const password: string = (this.shadowRoot?.getElementById("password") as HTMLInputElement).value;
        const firstName: string = (this.shadowRoot?.getElementById("firstName") as HTMLInputElement).value;
        const lastName: string = (this.shadowRoot?.getElementById("lastName") as HTMLInputElement).value;

        if (!email || !password || !firstName || !lastName) {
            return false;
        }

        // E-mail validatie
        const emailRegex: RegExp = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
        if (!emailRegex.test(email)) {
            return false;
        }

        // Wachtwoord validatie
        if (password.length < 6) {
            return false;
        }

        return true;
    }
}

// Registreer het custom element
window.customElements.define("webshop-page-register", RegisterPageComponent);
