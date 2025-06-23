import { ISessionService } from "@api/interfaces/ISessionService";
import { SessionService } from "@api/services/SessionService";
import { NextFunction, Request, Response } from "express";

const sessionService: ISessionService = new SessionService();

/**
 * Middleware die controleert of er een sessie-header ("x-session") of sessie-cookie ("session") aanwezig is.
 * Indien aanwezig, wordt geprobeerd de bijbehorende gebruiker-ID op te halen en toe te voegen aan het request-object.
 * @param req Het inkomende HTTP-verzoek.
 * @param _res Het HTTP-antwoord (wordt hier niet gebruikt).
 * @param next Functie om door te gaan naar de volgende middleware of routehandler.
 */
export async function sessionMiddleware(req: Request, _res: Response, next: NextFunction): Promise<void> {
    const sessionIdHeader: string | undefined = req.headers["x-session"] as string;
    const sessionIdCookie: string | undefined = req.cookies["session"] as string;

    // Geen sessie gevonden, doorgaan zonder userId
    if (!sessionIdHeader && !sessionIdCookie) {
        next();
        return;
    }

    // Kies sessie-ID uit header of cookie
    req.sessionId = sessionIdHeader || sessionIdCookie;

    // Haal userId op bij deze sessie
    const userId: number | undefined = await sessionService.getUserIdBySession(req.sessionId);

    // Voeg userId toe aan request
    req.userId = userId;

    next();
}

/**
 * Middleware die controleert of er een geldige gebruiker-ID (userId) aanwezig is op het request-object.
 * Indien niet aanwezig, geeft het een 401 Unauthorized response terug.
 * @param req Het inkomende HTTP-verzoek.
 * @param res Het HTTP-antwoord.
 * @param next Functie om door te gaan naar de volgende middleware of routehandler.
 */
export function requireValidSessionMiddleware(req: Request, res: Response, next: NextFunction): void {
    if (!req.userId) {
        res.status(401).end();
        return;
    }

    next();
}
