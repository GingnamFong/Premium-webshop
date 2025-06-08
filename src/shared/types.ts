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

export interface User {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    rankId: number;
    created_at: Date;
}

export interface Product {
    product_id: number;
    title: string;
    cover: string;
    banner: string;
    body_header: string;
    body_description: string;
    editions: string;
    price: number;
};
