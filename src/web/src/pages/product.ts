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
    private _editions: Product[] = [];

    public async connectedCallback(): Promise<void> {
        this.attachShadow({ mode: "open" });

        const root: ShadowRootWithAdopted = this.shadowRoot as ShadowRootWithAdopted;
        const sheet: CSSStyleSheet = await bootstrapSheetPromise;
        root.adoptedStyleSheets = [...root.adoptedStyleSheets, sheet];

        const urlParams: URLSearchParams = new URLSearchParams(window.location.search);
        const productId: string | null = urlParams.get("id");

        if (productId) {
            this._product = await this._productService.getProduct(Number(productId));
            this._editions = await this._productService.getProductEditions(this._product.title);
        }

        document.title = `GameHub | ${this._product?.title}`;

        console.log("PRODUCT:", this._product);
        console.log("EDITIONS:", this._editions);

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
                    ${this.renderBanner()}
                    ${this.renderImageGallery()}
                    ${this.renderHeading()}
                    ${this.renderEditions()}
                </main>

                <webshop-footer></webshop-footer>
            </div>
        `;

        this.shadowRoot.firstChild?.remove();
        this.shadowRoot.append(element);
    }

    private renderBanner(): HTMLElement {
        const product: Product | null = this._product;
        return html`
            <section class="position-relative overflow-hidden" style="height: 60vh;">
                <img src="${product.banner}" 
                        alt="${product.title}"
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
                            <a href="/" class="text-white text-decoration-none">${product.title}</a>
                        </small>
                    </nav>
                    <h1 class="display-4 fw-bold" style="margin-top: 10px; line-height: 1">${product.title}</h1>
                    <small class="text-muted fw-lighter">Mojang Studios</small>
                    <h4 class="fw-lighter" style="margin-top: 15px;">€${Number(product!.price).toFixed(2)}</h4>
                    <div class="d-flex align-center">
                        <button class="btn btn-light me-2" style="width: 150px">Add to Cart</button>
                        <button class="btn btn-light me-2"><img src="/assets/img/icons/heart.svg"></button>
                    </div>
                    <small class="d-block text-white text-decoration-none my-2 fw-lighter">Adventure, Action</small>
                </div>
            </section>        
        `;
    }

    private renderImageGallery(): HTMLElement {
        const product: Product | null = this._product;
        return html`
                <section class="py-5">
                    <div class="container">
                        <div class="row g-4">
                            <div class="col-md-4">
                                <div class="image-container">
                                    <img src="" alt="${product.title}">
                                    <div class="gradient-overlay"></div>
                                </div>
                            </div>
                            <div class="col-md-4">
                                <div class="image-container">
                                    <img src="" alt="${product.title}">
                                    <div class="gradient-overlay"></div>
                                </div>
                            </div>
                            <div class="col-md-4">
                                <div class="image-container">
                                    <img src="" alt="${product.title}">
                                    <div class="gradient-overlay"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>`;
    }

    private renderHeading(): HTMLElement {
        const product: Product | null = this._product;
        return html`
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
                </section>`;
    }

    // private renderEditions(): HTMLElement {
    //     const product: Product | null = this._product;
    //     const collectors: Product = this._editions.find(edition => edition.editions === "Collectors");
    //     console.log("COLLECTORS:", collectors);

    //     if (!collectors) {
    //         return html`
    //             <section class="py-5 bg-light">
    //                 <div>
    //                     <div class="container py-5">
    //                         <div class="row g-4">
    //                         <!-- Standard Edition -->
    //                             ${this._editions.filter(edition => edition.editions !== "Collectors").map(product =>
    //                             `<div class="col-md-6">
    //                                 <div class="card shadow-sm rounded-4 h-100">
    //                                     <img src="${product.banner}" class="card-img-top rounded-top-4" alt="Minecraft Standard Edition">
    //                                     <div class="card-body d-flex flex-column justify-content-between h-100">
    //                                         <div>
    //                                             <small class="text-muted">${product.title}</small>
    //                                             <div class="d-flex justify-content-between align-items-center mt-1 mb-2">
    //                                                 <h5 class="card-title m-0">${product.editions} Edition</h5>
    //                                                 <span class="fw-semibold">€${Number(product.price).toFixed(2)}</span>
    //                                             </div>
    //                                         </div>
    //                                         <button class="btn btn-dark w-100 mt-3" data-product-id="${product.product_id}">Add to Cart</button>
    //                                     </div>
    //                                 </div>
    //                             </div>`).join("")}
    //                         </div>
    //                     </div>
    //                 </div>
    //             </section>        
    //     `;
    //     }

    //     return html`
    //             <section class="py-5 bg-light">
    //                 <div>
    //                     <div class="container py-5">
    //                         <div class="row g-4">
    //                         <!-- Standard Edition -->
    //                             ${this._editions.filter(edition => edition.editions !== "Collectors").map(product =>
    //                             `<div class="col-md-6">
    //                                 <div class="card shadow-sm rounded-4 h-100">
    //                                     <img src="${product.banner}" class="card-img-top rounded-top-4" alt="Minecraft Standard Edition">
    //                                     <div class="card-body d-flex flex-column justify-content-between h-100">
    //                                         <div>
    //                                             <small class="text-muted">${product.title}</small>
    //                                             <div class="d-flex justify-content-between align-items-center mt-1 mb-2">
    //                                                 <h5 class="card-title m-0">${product.editions} Edition</h5>
    //                                                 <span class="fw-semibold">€${Number(product.price).toFixed(2)}</span>
    //                                             </div>
    //                                         </div>
    //                                         <button class="btn btn-dark w-100 mt-3" data-product-id="${product.product_id}">Add to Cart</button>
    //                                     </div>
    //                                 </div>
    //                             </div>`).join("")}
    //                         </div>
    //                     </div>

    //                     <div class="bg-dark text-white py-5">
    //                         <div class="container text-center">
    //                             <p class="text-warning mb-1">COLLECTORS EDITION</p>
    //                             <h2 class="mb-4">Own a Piece of Gaming History.</h2>

    //                             <div class="row justify-content-center align-items-stretch" style="gap: 0;">

    //                             <!-- Image -->
    //                             <div class="col-md-5 p-0" style="max-width: 400px;">
    //                                 <div style="
    //                                 position: relative;
    //                                 width: 100%;
    //                                 aspect-ratio: 1 / 1;
    //                                 overflow: hidden;
    //                                 border-top-left-radius: 0.5rem;
    //                                 border-bottom-left-radius: 0.5rem;
    //                                 ">
    //                                 <img 
    //                                     src="${collectors.cover}" 
    //                                     alt="${collectors.title} ${collectors.editions} Edition" 
    //                                     style="
    //                                     width: 100%;
    //                                     height: 100%;
    //                                     object-fit: cover;
    //                                     "
    //                                 />
    //                                 </div>
    //                             </div>

    //                             <!-- Info Card -->
    //                             <div class="col-md-5 p-0">
    //                                 <div style="
    //                                 background-color: #6c757d;
    //                                 color: white;
    //                                 display: flex;
    //                                 flex-direction: column;
    //                                 padding: 1.5rem;
    //                                 justify-content: center;
    //                                 height: 100%;
    //                                 border-top-right-radius: 0.5rem;
    //                                 border-bottom-right-radius: 0.5rem;
    //                                 ">
    //                                 <h5 style="color: #dee2e6;">${collectors.title}</h5>
    //                                 <div class="d-flex justify-content-between align-items-center mb-3">
    //                                     <h3 class="mb-0">${collectors.editions} Edition</h3>
    //                                     <span class="fw-bold">€${collectors.price}</span>
    //                                 </div>

    //                                 <div class="row">
    //                                     <div class="col-6">
    //                                     <ul class="list-unstyled text-start">
    //                                         <li>• 20.000 tokens</li>
    //                                         <li>• Minecraft Cook Book</li>
    //                                         <li>• In-Game Cape</li>
    //                                     </ul>
    //                                     </div>
    //                                     <div class="col-6">
    //                                     <ul class="list-unstyled text-start">
    //                                         <li>• 24/7 Game Hosting</li>
    //                                         <li>• Limited Edition Soundtrack Vinyl</li>
    //                                     </ul>
    //                                     </div>
    //                                 </div>

    //                                 <button class="btn btn-light w-100 mt-3" data-product-id="${collectors.product_id}">
    //                                     Add to Cart
    //                                 </button>
    //                                 </div>
    //                             </div>

    //                             </div>
    //                         </div>
    //                     </div>
                       
    //                 </div>
    //             </section>        
    //     `;
    // }

    private renderEditions(): HTMLElement {
        const product: Product | null = this._product;
        const editions: Product[] = this._editions;

        const standardEdition: Product[] = editions.filter(edition => edition.editions !== "Collectors");
        const collectorEdition: Product[] = editions.find(edition => edition.editions === "Collectors");

        const standardEditionHTML: string = standardEdition.map(product => `
            <div class="col-md-6">
                <div class="card shadow-sm rounded-4 h-100">
                    <img src="${product.banner}" class="card-img-top rounded-top-4" alt="Minecraft ${product.editions} Edition">
                    <div class="card-body d-flex flex-column justify-content-between h-100">
                        <div>
                            <small class="text-muted">${product.title}</small>
                            <div class="d-flex justify-content-between align-items-center mt-1 mb-2">
                                <h5 class="card-title m-0">${product.editions} Edition</h5>
                                <span class="fw-semibold">€${Number(product.price).toFixed(2)}</span>
                            </div>
                        </div>
                        <button class="btn btn-dark w-100 mt-3" data-product-id="${product.product_id}">Add to Cart</button>
                    </div>
                </div>
            </div>            
            `).join("");

        const collectorEditionHTML: string = collectorEdition
            ? `
            <div class="bg-dark text-white py-5">
                <div class="container text-center">
                    <p class="text-warning mb-1">COLLECTORS EDITION</p>
                    <h2 class="mb-4">Own a Piece of Gaming History.</h2>

                    <div class="row justify-content-center align-items-stretch" style="gap: 0;">
                    <!-- Image -->
                    <div class="col-md-5 p-0" style="max-width: 400px;">
                        <div style="
                        position: relative;
                        width: 100%;
                        aspect-ratio: 1 / 1;
                        overflow: hidden;
                        border-top-left-radius: 0.5rem;
                        border-bottom-left-radius: 0.5rem;
                        ">
                        <img 
                            src="${collectorEdition.cover}" 
                            alt="${collectorEdition.title} ${collectorEdition.editions} Edition" 
                            style="
                            width: 100%;
                            height: 100%;
                            object-fit: cover;
                            "
                        />
                        </div>
                    </div>

                    <!-- Info Card -->
                    <div class="col-md-5 p-0">
                        <div style="
                        background-color: #6c757d;
                        color: white;
                        display: flex;
                        flex-direction: column;
                        padding: 1.5rem;
                        justify-content: center;
                        height: 100%;
                        border-top-right-radius: 0.5rem;
                        border-bottom-right-radius: 0.5rem;
                        ">
                        <h5 style="color: #dee2e6;">${collectorEdition.title}</h5>
                        <div class="d-flex justify-content-between align-items-center mb-3">
                            <h3 class="mb-0">${collectorEdition.editions} Edition</h3>
                            <span class="fw-bold">€${collectorEdition.price}</span>
                        </div>

                        <div class="row">
                            <div class="col-6">
                            <ul class="list-unstyled text-start">
                                <li>• 20.000 tokens</li>
                                <li>• Minecraft Cook Book</li>
                                <li>• In-Game Cape</li>
                            </ul>
                            </div>
                            <div class="col-6">
                            <ul class="list-unstyled text-start">
                                <li>• 24/7 Game Hosting</li>
                                <li>• Limited Edition Soundtrack Vinyl</li>
                            </ul>
                            </div>
                        </div>

                        <button class="btn btn-light w-100 mt-3" data-product-id="${collectorEdition.product_id}">
                            Add to Cart
                        </button>
                        </div>
                    </div>
                    </div>

                </div>
            </div>
            `
            : "";

        return html`
            <section class="py-5 bg-light">
                <div>
                    ${standardEdition.length > 0
                    ? `
                        <div class="container py-5">
                            <div class="row g-4">
                                ${standardEditionHTML}
                            </div>
                        </div>
                    `
                    : ""}

                    ${collectorEditionHTML}
                </div>
            </section>
        `;
    }
}

window.customElements.define("webshop-page-product", ProductPageComponent);
