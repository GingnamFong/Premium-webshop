import { ProductRepository } from "@api/repositories/ProductRepository";
import { Product } from "@shared/types";

export class ProductService {
    public constructor(private readonly ProductRepo: ProductRepository) {}

    public async getProduct(productId: number): Promise<Product> {
        return this.ProductRepo.getProduct(productId);
    }

    public async addProductToWishlist(): Promise<Product[]> {
        return this.ProductRepo.getAllProducts();
    }

    public async getAllEditions(): Promise<Product[]> {
        return await this.ProductRepo.getProductEditions();
    }
}
