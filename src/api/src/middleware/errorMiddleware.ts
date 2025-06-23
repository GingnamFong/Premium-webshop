import { Request, Response, NextFunction } from "express";
import { errorHandler } from "../errors/errorHandler";

/**
 * Middleware voor foutafhandeling in de Express-applicatie.
 * Wanneer de fout een instantie is van de eigen errorHandler klasse,
 * wordt de meegegeven statuscode en foutmelding teruggestuurd.
 * Anders wordt een generieke 500 interne serverfout geretourneerd en de fout gelogd.
 * @param err De opgetreden fout (kan elk type zijn).
 * @param _req Het inkomende HTTP-verzoek (wordt hier niet gebruikt).
 * @param res Het HTTP-antwoord.
 * @param _next De volgende middleware functie (wordt hier niet gebruikt).
 */
export function errorMiddleware(err: unknown, _req: Request, res: Response, _next: NextFunction): void {
    if (err instanceof errorHandler) {
        res.status(err.statusCode).json({ error: err.message });
    }
    else {
        console.error(err); // Log de fout intern voor debugging
        res.status(500).json({ error: "Interne serverfout" });
    }
}
