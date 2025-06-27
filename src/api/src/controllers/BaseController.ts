import { Response } from "express";

/**
 * Een basisklasse voor controllers die verzoeken uitvoert (inclusief foutafhandeling).
 */
export abstract class BaseController {
    /**
     * Voert een async functie uit en stuurt de JSON-respons terug.
     * Bij een fout geeft het een 4xx- of 5xx-response met foutmelding.
     *
     * @typeParam T - Het verwachte datatype van de response.
     * @param res - De Express `Response` om data naar de client te sturen.
     * @param callback - Een functie die een `Promise<T>` teruggeeft.
     * @param statusCode - Optionele HTTP statuscode voor success (default = 200).
     */
    protected async handleRequest<T>(
        res: Response,
        callback: () => Promise<T>,
        statusCode = 200
    ): Promise<void> {
        try {
            const result: T = await callback();
            res.status(statusCode).json(result);
        }
        catch (error) {
            res.status(400).json({ error: (error as Error).message });
        }
    }
}
