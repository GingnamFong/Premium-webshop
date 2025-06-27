/**
 * Represents a session
 */
export type SessionResponse = {
    /** ID of the session */
    sessionId: string;
};

/**
 * Represents a welcome message
 */
export type WelcomeResponse = {
    /** Contents of the welcome message */
    message: string;
};

/**
 * Represents a secret message
 */
export type SecretResponse = {
    /** ID of the session */
    sessionId: string;
    /** ID of the user */
    userId: string;
};

export interface Product {
    product_id: number;
    title: string;
    cover: string;
    banner: string;
    body_header: string;
    body_description: string;
    editions: string;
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

export interface User {
    user_id: number;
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
