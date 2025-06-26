import { SecretResponse, SessionResponse, WelcomeResponse } from "@shared/types";
import { IWelcomeService } from "@web/interfaces/IWelcomeService";

/**
 * WelcomeService is verantwoordelijk voor het beheren van sessies, het ophalen van welkomstberichten
 * en geheime informatie via API-aanroepen.
 *
 * @remarks Deze klasse moet worden verwijderd in het uiteindelijke product!
 */
export class WelcomeService implements IWelcomeService {
    /**
     * Haal de huidige sessie op.
     * @returns Een Promise die resolveert naar de sessie-ID.
     * @throws Fout als de sessie niet kan worden opgehaald.
     */
    public async getSession(): Promise<string> {
        const response: Response = await fetch(`${VITE_API_URL}session`, {
            credentials: "include", // Stuur sessie-informatie mee
        });

        if (!response.ok) {
            throw new Error("Unable to fetch session.");
        }

        const sessionResponse: SessionResponse = await response.json() as unknown as SessionResponse;
        return sessionResponse.sessionId;
    }

    /**
     * Verwijder de huidige sessie.
     * @throws Fout als de sessie niet kan worden verwijderd.
     */
    public async deleteSession(): Promise<void> {
        const response: Response = await fetch(`${VITE_API_URL}session`, {
            method: "DELETE",
            credentials: "include", // Stuur sessie-informatie mee
        });

        if (!response.ok) {
            throw new Error("Unable to delete session.");
        }
    }

    /**
     * Haal het welkomstbericht op.
     * @returns Een Promise die resolveert naar het welkomstbericht.
     * @throws Fout als het welkomstbericht niet kan worden opgehaald.
     */
    public async getWelcome(): Promise<string> {
        const response: Response = await fetch(`${VITE_API_URL}welcome`, {
            credentials: "include", // Stuur sessie-informatie mee
        });

        if (!response.ok) {
            throw new Error("Unable to fetch welcome message.");
        }

        const welcomeResponse: WelcomeResponse = await response.json() as unknown as WelcomeResponse;
        return welcomeResponse.message;
    }

    /**
     * Haal geheime informatie op (zoals userId en sessieId).
     * @returns Een Promise die resolveert naar een string met geheime gegevens.
     * @throws Fout als de geheime informatie niet kan worden opgehaald.
     */
    public async getSecret(): Promise<string> {
        const response: Response = await fetch(`${VITE_API_URL}secret`, {
            credentials: "include", // Stuur sessie-informatie mee
        });

        if (!response.ok) {
            throw new Error("Unable to fetch secret.");
        }

        const secretResponse: SecretResponse = await response.json() as unknown as SecretResponse;
        return `Je bent user ID ${secretResponse.userId} met sessie ID ${secretResponse.sessionId}!`;
    }
}
