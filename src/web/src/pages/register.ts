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
            <div class="vh-100">
                <webshop-navigation></webshop-navigation>

                ${this.renderRegisterHTML()}
                
                <webshop-footer></webshop-footer>

                <div id="toast" style="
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
                    pointer-events: none;">
                </div>  
            </div>
        `;

        this.shadowRoot.firstChild?.remove();
        this.shadowRoot.append(element);

        this.shadowRoot.getElementById("register-form")?.addEventListener("submit", async e => {
            e.preventDefault();

            const firstName: string = (this.shadowRoot?.getElementById("firstName") as HTMLInputElement).value;
            const lastName: string = (this.shadowRoot?.getElementById("lastName") as HTMLInputElement).value;
            const email: string = (this.shadowRoot?.getElementById("email") as HTMLInputElement).value;
            const password: string = (this.shadowRoot?.getElementById("password") as HTMLInputElement).value;
            const errorLine: HTMLDivElement = this.shadowRoot?.getElementById("error") as HTMLDivElement;

            try {
                await this._userService.register(firstName, lastName, email, password);
                this.showToast("Account created!");

                setTimeout(() => {
                    window.location.href = "/login";
                }, 1000);
            }
            catch (error) {
                errorLine.textContent = (error as Error).message;
            }
        });
    }

    private renderRegisterHTML(): string {
        return `
                <main>
                    <div class="d-flex align-items-center justify-content-center bg-light">
                        <div class="container-fluid">
                            <div class="row h-100">
                            
                            <!-- Formulier (linkerkant) -->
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
                            
                            <!-- Afbeelding (rechterkant) -->
                            <div class="col-md-6 d-none d-md-block p-0 position-relative">
                                <div 
                                    class="h-100 w-100" 
                                    style="
                                    background-image: linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), 
                                                        url('assets/img/gta-banner.jpg');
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
}

window.customElements.define("webshop-page-register", RegisterPageComponent);
