import "@web/components/NavigationComponent";
import { html } from "@web/helpers/webComponents";

class LoginPageComponent extends HTMLElement {
    public connectedCallback(): void {
        this.attachShadow({ mode: "open" });
        this.render();
        this.addEventListeners();
    }

    private render(): void {
        if (!this.shadowRoot) return;

        const element: HTMLElement = html`
            <main class="login-main">
                <div class="container box">
                    <div class="left">
                        <div class="heading-info">
                            <h1>Welcome back</h1>
                            <p>Log in to continue where you left off — all your games, always within reach.</p>
                        </div>

                        <div class="info">
                            <div class="inputs">
                                <div class="input-data">
                                    <label>Email:</label>
                                    <input type="email" id="emailInput" />
                                    <span class="emailError"></span>
                                </div>
                                <div class="input-data">
                                    <label>Password:</label>
                                    <input type="password" id="passwordInput" />
                                    <span class="passwordError"></span>
                                </div>
                                <span class="loginError"></span>
                            </div>

                            <div class="forgot-password">
                                <p><u>Forgot your password?</u></p>
                            </div>

                            <div class="actions">
                                <button id="loginButton">Sign In</button>
                            </div>

                            <span class="redirect">
                                Don’t have an account?
                                <p class="redirect-button"><u>Create an account.</u></p>
                            </span>
                        </div>
                    </div>

                    <div class="right">
                        <img src="assets/img/..." alt="login" />
                    </div>
                </div>
            </main>
        `;

        this.shadowRoot.firstChild?.remove();
        this.shadowRoot.append(element);
    }

    private addEventListeners(): void {
        const loginButton: HTMLButtonElement | null = this.shadowRoot?.querySelector("#loginButton") as HTMLButtonElement;
        const emailInput: HTMLInputElement | null = this.shadowRoot?.querySelector("#emailInput") as HTMLInputElement;
        const passwordInput: HTMLInputElement | null = this.shadowRoot?.querySelector("#passwordInput") as HTMLInputElement;
        const loginError: HTMLSpanElement | null = this.shadowRoot?.querySelector(".loginError") as HTMLSpanElement;

        loginButton.addEventListener("click", () => {
            const email: string = emailInput.value;
            const password: string = passwordInput.value;

            if (!email || !password) {
                loginError.textContent = "Please enter both email and password.";
            }
            else {
                loginError.textContent = "";
                console.log("Logging in with", { email, password });
                // TODO: Add actual login logic here.
            }
        });
    }
}

window.customElements.define("webshop-page-login", LoginPageComponent);
