export class WishlistService {
    public async getUserWishlistProducts(userId: number): Promise<{ product_id: number; title: string; price: number }[]> {
        const response: Response = await fetch(`${VITE_API_URL}wishlist/${userId}`, {
            credentials: "include",
        });

        return await response.json() as { product_id: number; title: string; price: number }[];
    }
}
