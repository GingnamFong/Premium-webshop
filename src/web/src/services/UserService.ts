import { UserResponse } from "@shared/types";
import { BaseService } from "./BaseService";

/**
 * Serviceklasse vanuit de frontend voor gebruikerslogica zoals inloggen en registreren.
 * Extends {@link BaseService} om herbruikbare logica te gebruiken.
 */
export class UserService extends BaseService {
    /**
     * Logt een gebruiker in met zijn/haar gegevens
     *
     * @param email - De gebruiker's email adress
     * @param password - De gebruiker's wachtwoord
     *
     * @returns Een bericht met de userId, mits succesvol
     *
     * @throws {Error} Als de login mislukt, of de server een foutstatus geeft.
     */
    public async login(email: string, password: string): Promise<UserResponse> {
        return this.handleRequest<UserResponse>(`${VITE_API_URL}login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ email, password }),
        });
    }

    /**
     * Registreer een gebruiker
     *
     * @param first_name - Voornaam van de gebruiker
     * @param last_name - Achternaam van de gebruiker
     * @param email - Email van de gebruiker
     * @param password - Wachtwoord van de gebruiker
     *
     * @returns Een bericht met de userId, mits succesvol
     *
     * @throws {Error} Als de login mislukt, of de server een foutstatus geeft.
     */
    public async register(first_name: string, last_name: string, email: string, password: string): Promise<UserResponse> {
        return this.handleRequest<UserResponse>(`${VITE_API_URL}register`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ first_name, last_name, email, password }),
        });
    }
}
