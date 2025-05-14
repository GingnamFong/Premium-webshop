import { html } from "@web/helpers/webComponents";
import { bootstrapSheetPromise } from "@web/components/BootstrapSheetLoader";

interface ShadowRootWithAdopted extends ShadowRoot {
    adoptedStyleSheets: CSSStyleSheet[];
}

export class HomepageComponent extends HTMLElement {
        // private readonly _databaseService: DatabaseService = new DatabaseService();

    public async connectedCallback(): Promise<void> {
        if (!this.shadowRoot) {
            this.attachShadow({ mode: "open" });
        }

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
            <main>
                <section>
                    <div class="container">
                        <div class="content">
                            <h1 class="text-lefts">Where Quality Meets Passion</h1>
                            <p>This isn't just a shop — it's a showcase.</p>
                            <div class="button__group">
                                <button>Explore All Games</button>
                                <button>Learn More</button>
                            </div>
                        </div>
                    </div>
                </section>

                <section>
                    <div class="container">
                        <div class="content">
                            <div>
                                <h3>Standouts from the Collection</h3>
                                <p>A showcase of titles that go beyond the ordinary. Curated for excellence in design, gameplay, and experience.</p>
                            </div>

                            <div>
                                <div class="row">
                                    <div class="col-sm">card</div>
                                    <div class="col-sm">card</div>
                                    <div class="col-sm">card</div>
                                </div>
                                <button>Explore Games</button>
                            </div>
                        </div>
                    </div>
                </section>

                <section>
                    <div class="container">
                        <div class="content">
                            <div>
                                <div class="card__data">
                                    <div class="card">
                                        <div class="card__data-img"></div>
                                        <div class="card__data-text">
                                            <h3>More than 200 titles. Each one exceptional.</h3>
                                            <p>A premium collection crafted for true gamers</p>
                                        </div>
                                    </div>
                                    <div class="card">
                                        <div class="card__data-img"></div>
                                        <div class="card__data-text">
                                            <h3>Earn Rewards with every purchase.</h3>
                                            <p>Redeem your points for premium rewards made for true enthusiasts.</p>
                                            <label>Earn 10 points for every €1 spent.</label>
                                        </div>
                                    </div>
                                </div>
                                <button>Discover Your Benefits</button>
                            </div>
                        </div>
                    </div>
                </section>

                

            </main>
        `;

        this.shadowRoot.firstChild?.remove();
        this.shadowRoot.append(element);
    }

    public getProduct(): void {

    }
}

window.customElements.define("webshop-homepage", HomepageComponent);
