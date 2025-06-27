/**
 * Geeft de sessiegegevens terug
 */
export type SessionResponse = {
    /** ID van de sessie */
    sessionId: string;
};

/**
 * Geeft een welkomstbericht terug
 */
export type WelcomeResponse = {
    /** Inhoud van het welkomstbericht */
    message: string;
};

/**
 * Geeft een geheimbericht terug
 */
export type SecretResponse = {
    /** ID van de sessie */
    sessionId: string;
    /** ID van de gebruiker */
    userId: string;
};

/**
 * Geeft het antwoord van de gebruikers terug
 */
export type UserResponse = {
    /** Inhoud die wordt ontvangen van de API */
    message: string;
    /** ID van de gebruiker */
    userId: number;
};

/**
 * Geeft het antwoord van de gebruikers terug
 */
export type WishlistProductsResponse = {
    /** ID van het product */
    product_id: number;
    /** Titel van het product */
    title: string;
    /** Prijs van het product */
    price: number;
    editions_visible: boolean;
};

export type RegisterDTO = {
    first_name: string;
    last_name: string;
    email: string;
    password: string;
};

export type LoginDTO = {
    email: string;
    password: string;
};

export type WishlistProduct = {
    product_id: number;
    title: string;
    price: number;
};

/**
 * Geeft een foutmelding terug van de API
 */
export type ErrorResponse = {
    /** Optioneel bericht van de API */
    error?: string;
};

/**
 * Een product op de verlanglijst
 */
export type WishlistItem = {
    /** ID van. het product */
    productId: number;
    /** Kwantiteit van het product */
    quantity: number;
};

/**
 * Een product in de cart
 */
export type CartItem = {
    /** ID van. het product */
    productId: number;
    /** Kwantiteit van het product */
    quantity: number;
};

export type RegisterRequestBody = {
    first_name: string;
    last_name: string;
    email: string;
    password: string;
    rank_id: number | null;
};

export interface AuthSuccessResponse {
    message: string;
    userId: number;
}

export interface ErrorResponse {
    error: string;
}

export interface ShadowRootWithAdopted extends ShadowRoot {
    adoptedStyleSheets: CSSStyleSheet[];
}

export interface CartItem {
    productId: number;
    quantity: number;
}

export interface SessionListItem {
    productId: number;
    quantity: number;
}
