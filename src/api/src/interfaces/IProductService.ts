import { Product } from "@shared/types";

@Interface
export abstract class IProductService {
    public abstract getProduct(productId: number): Promise<Product>;
    public abstract getAllProducts(productId: number): Promise<Product[]>;
    public abstract getAllEditions(productId: number): Promise<Product[]>;
}
