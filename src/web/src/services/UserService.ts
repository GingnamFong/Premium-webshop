import { ErrorResponse, UserResponse } from "@shared/types";

export class UserService {
    /**
     * Logt een gebruiker in met zijn/haar gegevens
     *
     * @param email - De gebruiker's email adress
     * @param password - De gebruiker's wachtwoord
     * @returns Een bericht met de userId, mits succesvol
     * @throws Een error als de login is mislukt
     */
    public async login(email: string, password: string): Promise<UserResponse> {
        const response: Response = await fetch(`${VITE_API_URL}login`, {
            method: "POST",
            credentials: "include",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ email, password }),
        });

        if (!response.ok) {
            const data: ErrorResponse = await response.json() as ErrorResponse;
            throw new Error(data.error || "Login failed");
        }

        return await response.json() as UserResponse;
    }

    /**
     * Registreer een gebruiker
     *
     * @param first_name - Voornaam van de gebruiker
     * @param last_name - Achternaam van de gebruiker
     * @param email - Email van de gebruiker
     * @param password - Wachtwoord van de gebruiker
     * @returns Een bericht met de userId, mits succesvol
     * @throws Een error als de registratie is mislukt
     */
    public async register(first_name: string, last_name: string, email: string, password: string): Promise<UserResponse> {
        const response: Response = await fetch(`${VITE_API_URL}register`, {
            method: "POST",
            credentials: "include",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ first_name, last_name, email, password }),
        });

        if (!response.ok) {
            const data: ErrorResponse = await response.json() as ErrorResponse;
            throw new Error(data.error || "Login failed");
        }

        return await response.json() as UserResponse;
    }
}
