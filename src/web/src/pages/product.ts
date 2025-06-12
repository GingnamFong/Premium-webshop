import { Product } from "@shared/types";
import { bootstrapSheetPromise } from "@web/components/BootstrapSheetLoader";
import "@web/components/NavigationComponent";
import "@web/components/WelcomeComponent";
import "@web/components/FooterComponent";

import { html } from "@web/helpers/webComponents";
import { ProductService } from "@web/services/ProductService";

interface ShadowRootWithAdopted extends ShadowRoot {
    adoptedStyleSheets: CSSStyleSheet[];
}

class ProductPageComponent extends HTMLElement {
    private _productService = new ProductService();
    private _product: Product | null = null;

    public async connectedCallback(): Promise<void> {
        this.attachShadow({ mode: "open" });

        const root: ShadowRootWithAdopted = this.shadowRoot as ShadowRootWithAdopted;
        const sheet: CSSStyleSheet = await bootstrapSheetPromise;
        root.adoptedStyleSheets = [...root.adoptedStyleSheets, sheet];

        const urlParams: URLSearchParams = new URLSearchParams(window.location.search);
        const productId: string | null = urlParams.get("id");

        if (productId) {
            this._product = await this._productService.getProduct(Number(productId));
        }

        document.title = `GameHub | ${this._product?.title}`;

        this.render();
    }

    private render(): void {
        if (!this.shadowRoot) {
            return;
        }

        const product: Product | null = this._product;

        const element: HTMLElement = html`
            <div>
                <webshop-navigation></webshop-navigation>

                <main>
                    <section class="position-relative overflow-hidden" style="height: 60vh;">
                        <img src="${product?.banner}" 
                                alt="${product?.title}"
                                class="position-absolute top-0 start-0 w-100 h-100 object-fit-cover"
                                style="z-index: -2;">

                        <div class="position-absolute top-0 start-0 w-100 h-100"
                            style="background: linear-gradient(90deg,rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.7) 46%, rgba(0, 0, 0, 0) 100%); z-index: -1;">
                        </div>  

                        <div class="container text-white d-flex flex-column justify-content-center align-items-start h-100" style="z-index: 1;">
                            <nav class="mb-2">
                                <small>
                                    <a href="/" class="text-white text-decoration-none me-2">Home</a>
                                    <span class="me-2">/</span>
                                    <a href="/products" class="text-white text-decoration-none me-2">All Games</a>
                                    <span class="me-2">/</span>
                                    <a href="/" class="text-white text-decoration-none">${product?.title}</a>
                                </small>
                            </nav>
                            <h1 class="display-4 fw-bold" style="margin-top: 10px; line-height: 1">${product?.title}</h1>
                            <small class="text-muted fw-lighter">Mojang Studios</small>
                            <h4 class="fw-lighter" style="margin-top: 15px;">€${Number(product?.price).toFixed(2)}</h4>
                            <div class="d-flex align-center">
                                <button class="btn btn-light me-2" style="width: 150px">Add to Cart</button>
                                <button class="btn btn-light me-2"><img src="/assets/img/icons/heart.svg"></button>
                            </div>
                            <small class="d-block text-white text-decoration-none my-2 fw-lighter">Adventure, Action</small>
                        </div>
                    </section>

                    <section class="py-5">
                        <div class="container">
                            <div class="row g-4">
                                <div class="col-md-4">
                                    <div class="image-container">
                                        <img src="minecraft1.jpg" alt="${product?.title}">
                                        <div class="gradient-overlay"></div>
                                    </div>
                                </div>
                                <div class="col-md-4">
                                    <div class="image-container">
                                        <img src="minecraft2.jpg" alt="${product?.title}">
                                        <div class="gradient-overlay"></div>
                                    </div>
                                </div>
                                <div class="col-md-4">
                                    <div class="image-container">
                                        <img src="minecraft3.jpg" alt="${product?.title}">
                                        <div class="gradient-overlay"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>   
                    
                    <section class="py-5">
                        <div class="container">
                            <div class="row">
                                <div class="col-md-6">
                                    <h2>${product?.body_header}</h2>
                                </div>
                                <div class="col-md-6">
                                    <p >${product?.body_description}</p>
                                </div>
                            </div>
                        </div>
                    </section>   
                    
                    <section class="py-5 bg-light">
                    <div class="container">
                        <div class="row g-4">
                        <!-- Standard Edition -->
                        <div class="col-md-6">
                            <div class="card shadow-sm rounded-4 h-100">
                            <img src="${product?.banner}" class="card-img-top rounded-top-4" alt="Minecraft Standard Edition">
                            <div class="card-body d-flex flex-column justify-content-between h-100">
                                <div>
                                <small class="text-muted">Minecraft</small>
                                <div class="d-flex justify-content-between align-items-center mt-1 mb-2">
                                    <h5 class="card-title m-0">Standard Edition</h5>
                                    <span class="fw-semibold">45,00€</span>
                                </div>
                                </div>
                                <button class="btn btn-dark w-100 mt-3">Add to Cart</button>
                            </div>
                            </div>
                        </div>

                        <!-- Deluxe Edition -->
                        <div class="col-md-6">
                        <div class="card shadow-sm rounded-4 h-100">
                            <img src="${product?.banner}" class="card-img-top rounded-top-4" alt="Minecraft Deluxe Edition">
                            <div class="card-body d-flex flex-column justify-content-between h-100">
                            <div>
                                <small class="text-muted">Minecraft</small>
                                <div class="d-flex justify-content-between align-items-center mt-1">
                                <h5 class="card-title m-0">Deluxe Edition</h5>
                                <span class="fw-semibold">35,00€</span>
                                </div>

                                <!-- Gesplitste lijst in 2 kolommen -->
                                <div class="row mt-2">
                                <div class="col-6">
                                    <ul class="mb-0 ps-3">
                                    <li>10 skins</li>
                                    <li>3 emotes</li>
                                    <li>1600 tokens</li>
                                    </ul>
                                </div>
                                <div class="col-6">
                                    <ul class="mb-0 ps-3">
                                    <li>Minecraft Legends (PS4)</li>
                                    <li>Minecraft Dungeons (PS5)</li>
                                    </ul>
                                </div>
                                </div>
                            </div>

                            <button class="btn btn-dark w-100 mt-3">Add to Cart</button>
                            </div>
                        </div>
                        </div>

                        </div>
                    </div>
                    </section>

                </main>

                <webshop-footer></webshop-footer>
            </div>
        `;

        this.shadowRoot.firstChild?.remove();
        this.shadowRoot.append(element);
    }
}

window.customElements.define("webshop-page-product", ProductPageComponent);
