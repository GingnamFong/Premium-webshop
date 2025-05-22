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
    productId: number;
    title: string;
    body_header: string;
    body_description: string;
    editions: string;
    price: number;
};

export interface User {
    userId: number;
    first_name: string;
    last_name: string;
    email: string;
    password: string;
    rank: string;
    created_at: Date;
    updated_at: Date;
};
