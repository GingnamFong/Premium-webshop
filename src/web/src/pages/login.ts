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
        this.addEventListeners();
    }

    private render(): void {
        if (!this.shadowRoot) return;

        const element: HTMLElement = html`
            <div class="vh-100">
                <webshop-navigation></webshop-navigation>

                <main>
                    <!-- <form class="container py-5" id="login-form">
                        <h2>Login</h2>
                        <input type="email" id="email" placeholder="Email" required />
                        <input type="password" id="password" placeholder="Password" required />
                        <button type="submit">Login</button>
                        <div id="error" class="error"></div>

                        <a href="/register">Registreren?</a>
                    </form> -->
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
                // window.location.href = "/";
                window.alert("Login succesvol!");
            }
            catch (error) {
                errorLine.textContent = (error as Error).message;
            }
        });
    }

    private addEventListeners(): void {
        const loginButton: HTMLButtonElement = this.shadowRoot?.querySelector("#loginButton") as HTMLButtonElement;
        const emailInput: HTMLInputElement = this.shadowRoot?.querySelector("#emailInput") as HTMLInputElement;
        const passwordInput: HTMLInputElement = this.shadowRoot?.querySelector("#passwordInput") as HTMLInputElement;
        const loginError: HTMLSpanElement = this.shadowRoot?.querySelector(".loginError") as HTMLSpanElement;

        loginButton.addEventListener("click", async () => {
            const email: string = emailInput.value.trim();
            const password: string = passwordInput.value;

            if (!email || !password) {
                loginError.textContent = "Please enter both email and password.";
                return;
            }

            loginError.textContent = "";

            try {
                const response = await fetch("http://localhost:3000/login", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ email, password }),
                });

                const data = await response.json();

                if (!response.ok) {
                    loginError.textContent = data.error || "Login failed.";
                    return;
                }

                console.log("Login success:", data);

                window.location.href = "/home.html";
            }
            catch (error: unknown) {
                const err: Error = error instanceof Error ? error : new Error(String(error));
                console.error("Login error:", err);
                loginError.textContent = "Server error, please try again.";
            }
        });
    }
}

window.customElements.define("webshop-page-login", LoginPageComponent);
