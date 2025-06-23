import { SessionListItem } from "@shared/types";

export type StorageKey = "cart" | "wishlist";
/**
 * Werkt de lijst van items in de sessie op (zoals winkelwagentje of verlanglijst) door de hoeveelheid van het product te verhogen of het toe te voegen aan de lijst.
 * @param key - De sleutel voor het sessie-item (kan 'cart' of 'wishlist' zijn).
 * @param productId - Het product-ID van het item dat wordt toegevoegd of bijgewerkt in de lijst.
 * @remarks
 * Als het item al aanwezig is in de lijst (gebaseerd op het `productId`), wordt de hoeveelheid met 1 verhoogd. Als het item nog niet aanwezig is, wordt het toegevoegd met een hoeveelheid van 1.
 * De lijst wordt opgeslagen in de `sessionStorage` onder de opgegeven sleutel (`key`).
 * @throws Er wordt geen fout gegooid, maar het gedrag van de functie is afhankelijk van de aanwezigheid van de opgegeven sleutel in `sessionStorage`.
 */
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
