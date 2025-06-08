import { User } from "@shared/types";
import { html } from "@web/helpers/webComponents";
import { UserService } from "@web/services/UserService";

export class UserComponent extends HTMLElement {
    private _userService = new UserService();

    public async connectedCallback(): Promise<void> {
        this.attachShadow({ mode: "open" });

        const user: User = await this._userService.getUser(1); // voorbeeld-ID
        console.log(user);
        this.render(user);
    }

    private render(user: { firstName: string }): void {
        if (!this.shadowRoot) return;

        const element: HTMLElement = html`
            <div>
                <h2>${user.firstName}</h2>
            </div>
        `;

        this.shadowRoot.firstChild?.remove();
        this.shadowRoot.append(element);
    }
}

window.customElements.define("webshop-user", UserComponent);
