import "@web/components/NavigationComponent";
import "@web/components/WelcomeComponent";
import { html } from "@web/helpers/webComponents";
import { UserService } from "@web/services/UserService";

class ExamplePageComponent extends HTMLElement {
    private _userService = new UserService();

    public connectedCallback(): void {
        this.attachShadow({ mode: "open" });

        this.render();

        const buttonElement: HTMLButtonElement = this.shadowRoot?.getElementById("button") as HTMLButtonElement;
        const firstNameInput: HTMLInputElement = this.shadowRoot?.getElementById("firstName") as HTMLInputElement;
        const lastNameInput: HTMLInputElement = this.shadowRoot?.getElementById("lastName") as HTMLInputElement;
        const emailInput: HTMLInputElement = this.shadowRoot?.getElementById("email") as HTMLInputElement;
        const passwordInput: HTMLInputElement = this.shadowRoot?.getElementById("password") as HTMLInputElement;
        buttonElement.addEventListener("click", async () => {
            const user: boolean = await this._userService.createUser(firstNameInput.value, lastNameInput.value, emailInput.value, passwordInput.value);
            console.log(user);
        });
        console.log(buttonElement);
    }

    private render(): void {
        if (!this.shadowRoot) {
            return;
        }

        const element: HTMLElement = html`
            <div>
                <webshop-navigation></webshop-navigation>

                <div>
                    <h1>
                        Register page
                    </h1>
                    <input id="firstName" placeholder="First name"/>
                    <input id="lastName" placeholder="Last name"/>

                    <blockquote></blockquote>

                    <input id="password" placeholder="Password"/>

                    <blockquote></blockquote>

                    <input id="email" placeholder="Email"/>

                    <blockquote></blockquote>

                    <button id="button">Registreren</button>

                    <p class="class">
                        Dit is register.html!
                    </p>
                </div>
            </div>
        `;

        this.shadowRoot.firstChild?.remove();
        this.shadowRoot.append(element);
    }
}

window.customElements.define("webshop-page-example", ExamplePageComponent);
