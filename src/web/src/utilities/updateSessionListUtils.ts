import { SessionListItem } from "@shared/types";

export type StorageKey = "cart" | "wishlist";

export function updateSessionList(key: StorageKey, productId: number): void {
    const raw: string | null = sessionStorage.getItem(key);
    const list: SessionListItem[] = raw ? JSON.parse(raw) as SessionListItem[] : [];
    const item: SessionListItem | undefined = list.find(i => i.productId === productId);

    if (item) {
        item.quantity += 1;
    }
    else {
        list.push({ productId, quantity: 1 });
    }

    sessionStorage.setItem(key, JSON.stringify(list));
}
