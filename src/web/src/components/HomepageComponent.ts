import "@web/components/NavigationComponent";
import "@web/components/WelcomeComponent";
import "@web/components/FooterComponent";
import { html } from "@web/helpers/webComponents";
import { bootstrapSheetPromise } from "@web/components/BootstrapSheetLoader";
import { ProductService } from "@web/services/ProductService";
import { Product, ShadowRootWithAdopted } from "@shared/types";
import { AddToWishlist } from "@web/utilities/addToWishlistUtils";
export class HomepageComponent extends HTMLElement {
    private _productService = new ProductService();

    public async connectedCallback(): Promise<void> {
        if (!this.shadowRoot) {
            this.attachShadow({ mode: "open" });
        }

        const root: ShadowRootWithAdopted = this.shadowRoot as ShadowRootWithAdopted;
        const sheet: CSSStyleSheet = await bootstrapSheetPromise;
        root.adoptedStyleSheets = [...root.adoptedStyleSheets, sheet];

        await this.render();
        AddToWishlist(this.shadowRoot);
    }

    private async render(): Promise<void> {
        if (!this.shadowRoot) {
            return;
        }

        const productOne: Product = await this._productService.getProduct(1);
        const productTwo: Product = await this._productService.getProduct(2);
        const productThree: Product = await this._productService.getProduct(3);

        const element: HTMLElement = html`
        <div>
            <webshop-navigation></webshop-navigation>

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
                                        <div class="h-100 product-card" style="cursor: pointer;">
                                            <div class="position-relative" style="height: 200px; border-radius: 10px; overflow: hidden;">
                                                <img src="${productOne.banner}" alt="s" class="w-100 h-100 object-fit-cover" style="border-radius: 10px;">
                                                <div class="position-absolute top-0 end-0 m-2">
                                                    <button class="btn btn-light rounded-sm wishlist-btn" type="button" data-product-id="${productOne.product_id}" data-action="wishlist">
                                                        <img src="/assets/img/icons/heart.svg">
                                                    </button>
                                                </div>
                                            </div>
                                            <div class="card-body py-3">
                                                <h5 class="card-title">${productOne.title}</h5>
                                                <p class="card-text">€${Number(productOne.price).toFixed(2)}</p>
                                            </div>
                                        </div>
                                    </div> 
                                    <!-- Game Card 2 -->
                                    <div class="col-md-4">
                                        <div class="h-100 product-card" style="cursor: pointer;">
                                            <div class="position-relative" style="height: 200px; border-radius: 10px; overflow: hidden;">
                                                <img src="${productTwo.banner}" alt="s" class="w-100 h-100 object-fit-cover" style="border-radius: 10px;">
                                                <div class="position-absolute top-0 end-0 m-2">
                                                    <button class="btn btn-light rounded-sm wishlist-btn" type="button" data-product-id="${productTwo.product_id}" data-action="wishlist">
                                                        <img src="/assets/img/icons/heart.svg">
                                                    </button>
                                                </div>
                                            </div>
                                            <div class="card-body py-3">
                                                <h5 class="card-title">${productTwo.title}</h5>
                                                <p class="card-text">€${Number(productTwo.price).toFixed(2)}</p>
                                            </div>
                                        </div>
                                    </div> 
                                    <!-- Game Card 3 -->
                                    <div class="col-md-4">
                                        <div class="h-100 product-card" style="cursor: pointer;">
                                            <div class="position-relative" style="height: 200px; border-radius: 10px; overflow: hidden;">
                                                <img src="${productThree.banner}" alt="s" class="w-100 h-100 object-fit-cover" style="border-radius: 10px;">
                                                <div class="position-absolute top-0 end-0 m-2">
                                                    <button class="btn btn-light rounded-sm wishlist-btn" type="button" data-product-id="${productThree.product_id}" data-action="wishlist">
                                                        <img src="/assets/img/icons/heart.svg">
                                                    </button>
                                                </div>
                                            </div>
                                            <div class="card-body py-3">
                                                <h5 class="card-title">${productThree.title}</h5>
                                                <p class="card-text">€${Number(productThree.price).toFixed(2)}</p>
                                            </div>
                                        </div>
                                    </div> 
                                </div>
                                <div class="mt-2">
                                    <a href="/products" class="btn btn-outline-dark">Explore Games</a>
                                </div>
                                </div>
                            </section>    

                            <section class="container py-5">
                                <div class="card mb-4 border-0 p-4 px-5 bg-light">
                                    <div class="row g-4 align-items-center">
                                        <div class="col-md-6 mr-5">
                                        <img src="/assets/img/games.png" alt="GTA" class="img-fluid rounded">
                                        </div>
                                        <div class="col-md-6">
                                        <h4 class="fw-bold">More than 200 titles.<br>Each one exceptional.</h4>
                                        <p class="text-muted">A premium collection crafted for true gamers</p>
                                        </div>
                                    </div>
                                </div>

                                <!-- Section 2: Rewards -->
                                <div class="card mb-4 border-0 p-4 px-5 bg-light">
                                    <div class="row g-4 align-items-center">
                                        <div class="col-md-6">
                                        <h4 class="fw-bold">Earn Rewards with<br>every purchase</h4>
                                        <p class="text-muted mb-1">Redeem your points for premium rewards made for true enthusiasts.</p>
                                        <p><strong>Earn 10 points for every €1 spent.</strong></p>
                                        </div>
                                        <div class="col-md-6">
                                        <img src="/assets/img/macbook.png" alt="Tablet" class="img-fluid rounded">
                                        </div>
                                    </div>
                                </div> 
                            </section>                           
                        </main>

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
                            pointer-events: none;
                        ">
                            Added to cart!
                        </div> 
                    </div>           
        `;

        this.shadowRoot.firstChild?.remove();
        this.shadowRoot.append(element);
    }
}

window.customElements.define("webshop-homepage", HomepageComponent);
