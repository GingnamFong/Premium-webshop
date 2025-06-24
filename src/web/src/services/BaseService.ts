import { ErrorResponse } from "@shared/types";

/**
 * Een basisklasse voor services die verzoeken uitvoert inclusief foutafhandeling.
 */
export class BaseService {
    /**
     * Voert een request uit en verwerkt het response als JSON.
     * Bevat foutafhandeling voor niet-succesvolle responses.
     *
     * @param input - De URL voor het verzoek.
     * @param init - (Optionele) instellingen voor het verzoek (zoals methode, headers, body).
     *
     * @returns Een `Promise` met een object van type `T` als de response succesvol is.
     *
     * @throws {Error} Als de response een foutstatus bevat (bijv. 400 of 500),
     * of als het antwoordtype niet wordt ondersteund.
     *
     * @example
     * const product = await this.handleRequest<Product>('https://api.example.com/product/1');
     */
    protected async handleRequest<T>(input: RequestInfo, init?: RequestInit): Promise<T> {
        const response: Response = await fetch(input, {
            credentials: "include",
            ...init,
        });

        // Haal op wat voor soort antwoord er wordt meegegeven in header.
        const contentType: string | null = response.headers.get("Content-Type");

        if (!response.ok) {
            let errorMessage: string = `HTTP error! Status: ${response.status}`;

            if (contentType && contentType.includes("application/json")) {
                const errorData: ErrorResponse = await response.json() as ErrorResponse;
                errorMessage = errorData.error || errorMessage;
            }

            throw new Error(errorMessage);
        }

        if (contentType && contentType.includes("application/json")) {
            return response.json() as Promise<T>;
        }

        // Als het geen JSON is, return iets anders of gooi error.
        throw new Error("Unsupported response type");
    }
}
