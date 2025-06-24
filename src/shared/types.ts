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
};

export type LoginRequestBody = {
    email: string;
    password: string;
};

/**
 * Beschrijft een product in de webshop
 */
export interface Product {
    /** ID van het product */
    product_id: number;
    /** Naam van het product */
    title: string;
    /** URL naar de coverafbeelding van het product */
    cover: string;
    /** URL naar de bannerafbeelding van het product */
    banner: string;
    /** Hoofdtekst van het product */
    body_header: string;
    /** Beschrijving van het product */
    body_description: string;
    /** Soort editie (standaard/premium/collectors) */
    editions: string;
    /** Prijs van het product in euro's */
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
