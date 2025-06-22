import { Request, Response, NextFunction } from "express";
import { UserError } from "../errors/UserError";

export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction): void {
    if (err instanceof UserError) {
        res.status(err.statusCode).json({ error: err.message });
    }
    else {
        console.error(err); // log intern
        res.status(500).json({ error: "Interne serverfout" });
    }
}
