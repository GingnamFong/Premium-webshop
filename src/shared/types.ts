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

/**
 * Represents a wishlist product
 */
export type WishlistItem = {
    productId: number;
    quantity: number;
};

/**
 * Represents a cart product
 */
export type CartItem = {
    productId: number;
    quantity: number;
};

/**
 * Represents a product
 */
export interface Product {
    /** ID of the product */
    product_id: number;
    /** Title of the product */
    title: string;
    /** URL to the product's cover image */
    cover: string;
    /** URL to the product's banner image */
    banner: string;
    /** Heading text of the product */
    body_header: string;
    /** Descripion text of the product */
    body_description: string;
    /** Type of edition of the product */
    editions: string;
    /** Price of the product */
    price: number;
};

/**
 * Represents a user
 */
export interface User {
    /** ID of the user */
    user_id: number;
    /** First name of the user */
    first_name: string;
    /** Last name of the user */
    last_name: string;
    /** Email address of the user */
    email: string;
    /** Hashed password of the user */
    password: string;
    /** ID of the user's rank */
    rank_id: null;
};
