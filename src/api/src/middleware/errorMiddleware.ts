import { Request, Response, NextFunction } from "express";
import { errorHandler } from "../errors/errorHandler";

export function errorMiddleware(err: unknown, _req: Request, res: Response, _next: NextFunction): void {
    if (err instanceof errorHandler) {
        res.status(err.statusCode).json({ error: err.message });
    }
    else {
        console.error(err); // log intern
        res.status(500).json({ error: "Interne serverfout" });
    }
}
