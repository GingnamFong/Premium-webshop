/**
 * Vertegenwoordigt een sessie.
 */
export type SessionResponse = {
    /** ID van de sessie */
    sessionId: string;
};

/**
 * Vertegenwoordigt een welkomstbericht.
 */
export type WelcomeResponse = {
    /** Inhoud van het welkomstbericht */
    message: string;
};

/**
 * Vertegenwoordigt een geheim bericht.
 */
export type SecretResponse = {
    /** ID van de sessie */
    sessionId: string;
    /** ID van de gebruiker */
    userId: string;
};

/**
 * Vertegenwoordigt een product met details en prijsinformatie.
 */
export interface Product {
    /** Unieke identificatie van het product */
    product_id: number;
    /** Titel van het product */
    title: string;
    /** URL of pad naar de cover-afbeelding */
    cover: string;
    /** URL of pad naar de banner-afbeelding */
    banner: string;
    /** Koptekst van de productbeschrijving */
    body_header: string;
    /** Uitgebreide beschrijving van het product */
    body_description: string;
    /** Beschikbare edities van het product */
    editions: string;
    /** Prijs van het product */
    price: number;
    /** Of de edities zichtbaar zijn */
    editions_visible: boolean;
}

/**
 * Data Transfer Object voor gebruikersregistratie.
 */
export type RegisterDTO = {
    /** Voornaam van de gebruiker */
    first_name: string;
    /** Achternaam van de gebruiker */
    last_name: string;
    /** E-mailadres van de gebruiker */
    email: string;
    /** Wachtwoord in platte tekst */
    password: string;
};

/**
 * Data Transfer Object voor gebruikersinloggen.
 */
export type LoginDTO = {
    /** E-mailadres van de gebruiker */
    email: string;
    /** Wachtwoord in platte tekst */
    password: string;
};

/**
 * Vertegenwoordigt een product in de verlanglijst van een gebruiker.
 */
export interface WishlistProduct {
    /** Unieke identificatie van het product */
    product_id: number;
    /** Titel van het product */
    title: string;
    /** Prijs van het product */
    price: number;
}

/**
 * Vertegenwoordigt een gebruiker in het systeem.
 */
export interface User {
    /** Unieke identificatie van de gebruiker */
    user_id: number;
    /** Voornaam van de gebruiker */
    first_name: string;
    /** Achternaam van de gebruiker */
    last_name: string;
    /** E-mailadres van de gebruiker */
    email: string;
    /** Gehasht wachtwoord van de gebruiker */
    password: string;
    /** Rang-ID van de gebruiker of null als deze ontbreekt */
    rank_id: number | null;
}

/**
 * Respons bij succesvolle authenticatie.
 */
export interface AuthSuccessResponse {
    /** Succesbericht */
    message: string;
    /** Unieke identificatie van de geauthenticeerde gebruiker */
    userId: number;
}

/**
 * Respons bij een foutmelding.
 */
export interface ErrorResponse {
    /** Foutmelding */
    error: string;
}

/**
 * Uitgebreide ShadowRoot interface met adopted style sheets.
 */
export interface ShadowRootWithAdopted extends ShadowRoot {
    /** Array van geadopteerde CSS-stijlenbladen */
    adoptedStyleSheets: CSSStyleSheet[];
}

/**
 * Vertegenwoordigt een item in een winkelwagen.
 */
export interface CartItem {
    /** Unieke identificatie van het product */
    productId: number;
    /** Hoeveelheid van het product */
    quantity: number;
}

/**
 * Vertegenwoordigt een item in een sessielijst (bijv. bestelling of winkelwagensessie).
 */
export interface SessionListItem {
    /** Unieke identificatie van het product */
    productId: number;
    /** Hoeveelheid van het product */
    quantity: number;
}
