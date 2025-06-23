import { AuthSuccessResponse, ErrorResponse } from "@shared/types";

/**
 * UserService is een klasse die verantwoordelijk is voor het afhandelen van gebruikersauthenticatie,
 * zoals inloggen en registreren via de API.
 */
export class UserService {
    /**
     * Voer inloggen uit met de opgegeven gebruikersgegevens.
     * @param email Het e-mailadres van de gebruiker.
     * @param password Het wachtwoord van de gebruiker.
     * @returns Een Promise die resolveert naar een AuthSuccessResponse als het inloggen succesvol is.
     * @throws Een fout als het inloggen mislukt.
     */
    public async login(email: string, password: string): Promise<AuthSuccessResponse> {
        const response: Response = await fetch(`${VITE_API_URL}login`, {
            method: "POST",
            credentials: "include", // Stuur sessie-informatie mee
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ email, password }),
        });

        if (!response.ok) {
            const data: ErrorResponse = await response.json() as ErrorResponse;
            throw new Error(data.error || "Login failed");
        }

        return await response.json() as AuthSuccessResponse;
    }

    /**
     * Registreer een nieuwe gebruiker met de opgegeven gegevens.
     * @param first_name De voornaam van de gebruiker.
     * @param last_name De achternaam van de gebruiker.
     * @param email Het e-mailadres van de gebruiker.
     * @param password Het wachtwoord van de gebruiker.
     * @returns Een Promise die resolveert naar een AuthSuccessResponse als de registratie succesvol is.
     * @throws Een fout als de registratie mislukt.
     */
    public async register(first_name: string, last_name: string, email: string, password: string): Promise<AuthSuccessResponse> {
        const response: Response = await fetch(`${VITE_API_URL}register`, {
            method: "POST",
            credentials: "include", // Stuur sessie-informatie mee
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ first_name, last_name, email, password }),
        });

        if (!response.ok) {
            const data: ErrorResponse = await response.json() as ErrorResponse;
            throw new Error(data.error || "Registration failed");
        }

        return await response.json() as AuthSuccessResponse;
    }
}
