import { Product } from "@shared/types";

@Interface
export abstract class IProductService {
    public abstract getProduct(productId: number): Promise<Product>;
    public abstract getAllProducts(): Promise<Product[]>;
    public abstract getProductEditions(productName: string): Promise<Product[]>;
}
