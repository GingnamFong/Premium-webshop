import { Request, Response, NextFunction } from "express";
import { ErrorAPI } from "../errors/errorHandler";

/**
 * Middleware voor foutafhandeling in de Express-applicatie.
 * Wanneer de fout een instantie is van de eigen errorAPI klasse,
 * wordt de meegegeven statuscode en foutmelding teruggestuurd.
 * Anders wordt een generieke 500 interne serverfout geretourneerd en de fout gelogd.
 * @param err De opgetreden fout (kan elk type zijn).
 * @param req De HTTP-aanvraag die werd verwerkt toen de fout optrad.
 * @param res Het HTTP-antwoord.
 * @param _next De volgende middleware functie (wordt hier niet gebruikt).
 */
export function errorMiddleware(err: unknown, req: Request, res: Response, _next: NextFunction): void {
    if (err instanceof ErrorAPI) {
        // Log extra context bij custom fout
        console.error(`ErrorAPI bij ${req.method} ${req.originalUrl}`);
        console.error(err.message);

        res.status(err.statusCode).json({ error: err.message });
    }
    else {
        // Algemene foutafhandeling
        console.error(`Onbekende fout bij ${req.method} ${req.originalUrl}`);
        console.error(err);
        res.status(500).json({ error: "Interne serverfout" });
    }
}
