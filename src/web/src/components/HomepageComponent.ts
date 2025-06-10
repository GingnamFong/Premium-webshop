import { html } from "@web/helpers/webComponents";
import { bootstrapSheetPromise } from "@web/components/BootstrapSheetLoader";
// import { ProductService } from "@web/services/ProductService";

interface ShadowRootWithAdopted extends ShadowRoot {
    adoptedStyleSheets: CSSStyleSheet[];
}

export class HomepageComponent extends HTMLElement {
    // private _productService = new ProductService();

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
                <section class="position-relative overflow-hidden" style="height: 80vh;">
                    <!-- Video background -->
                    <video autoplay muted loop playsinline
                        class="position-absolute top-0 start-0 w-100 h-100 object-fit-cover"
                        style="z-index: -2;">
                        <source src="/assets/img/video.mp4" type="video/mp4">
                    </video>

                    <!-- Dark gradient overlay -->
                    <div class="position-absolute top-0 start-0 w-100 h-100"
                        style="background: linear-gradient(to bottom, rgba(0,0,0,0.5), rgba(0,0,0,0.8)); z-index: -1;">
                    </div>

                    <!-- Content -->
                    <div class="container text-white d-flex flex-column justify-content-center align-items-start h-100" style="z-index: 1;">
                        <h1 class="display-4 fw-bold">Where Quality<br>Meets Passion</h1>
                        <p class="lead">This isn't just a shop — it's a showcase.</p>
                        <div class="mt-4">
                        <a href="/products" class="btn btn-light me-2">Explore All Games</a>
                        <a href="#" class="btn btn-outline-light">Learn More</a>
                        </div>
                    </div>
                </section>

                <section class="py-5 bg-white">
                    <div class="container text-center">
                    <h2 class="fw-bold">Standouts from the Collection</h2>
                    <p class="text-muted mb-5">A showcase of titles that go beyond the ordinary. Curated for excellence in design, gameplay, and experience.</p>
                    <div class="row g-4 justify-content-center">
                        <!-- Game Card 1 -->
                         
                        <div class="col-md-4">
                            <div class="game-placeholder" style="background-color: #1b263b; border-radius: 10px; height: 200px;"></div>
                            <h5 class="game-title">ss</h5>
                            <div class="game-price">90,00€</div>
                        </div>
                        <!-- Game Card 2 -->
                        <div class="col-md-4">
                        <div class="game-placeholder" style="background-color: #1b263b; border-radius: 10px; height: 200px;"></div>
                        <h5 class="game-title">Minecraft</h5>
                        <div class="game-price">45,00€</div>
                        </div>
                        <!-- Game Card 3 -->
                        <div class="col-md-4">
                        <div class="game-placeholder" style="background-color: #1b263b; border-radius: 10px; height: 200px;"></div>
                        <h5 class="game-title">Stardew Valley</h5>
                        <div class="game-price">15,00€</div>
                        </div>
                    </div>
                    <div class="mt-5">
                        <a href="/products" class="btn btn-outline-dark">Explore Games</a>
                    </div>
                    </div>
                </section>                

                <!-- <section>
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
                </section> -->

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
}

window.customElements.define("webshop-homepage", HomepageComponent);
