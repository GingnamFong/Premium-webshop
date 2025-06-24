import { IUserService } from "@api/interfaces/IUserService";
import { UserService } from "@api/services/UserService";
import { Request, Response } from "express";
import { User, RegisterRequestBody, LoginRequestBody } from "@shared/types";
import { BaseController } from "./BaseController";

/**
 * Controller voor het afhandelen van HTTP verzoeken van gebruikers
 * Communiceert met de UserService en stuurt een JSON terug.
 */
export class UserController extends BaseController {
    private readonly _userService: IUserService = new UserService();

    /**
     * Verwerkt een registratie van een nieuwe gebruiker.
     * Stuurt een succesbericht terug met de ID van de gebruiker,
     * of een foutmelding bij mislukking.
     *
     * @param req - De Express `Request`, verwacht `first_name`, `last_name`, `email` en `password` in de `body`.
     * @param res - De Express `Response` om het resultaat terug naar de client te sturen.
     */
    public async register(req: Request, res: Response): Promise<void> {
        const { first_name, last_name, email, password } = req.body as RegisterRequestBody;

        await this.handleRequest(res, async () => {
            const user: User = await this._userService.register(first_name, last_name, email, password);
            return { message: "User registered successfully", userId: user.user_id };
        }, 201);
    }

    /**
     * Verwerkt een login van een bestaande gebruiker.
     * Stuurt gebruikersgegevens terug als de inlog succesvol is,
     * of een foutmelding bij mislukking.
     *
     * @param req - De Express `Request`, verwacht `email` en `password` in de `body`.
     * @param res - De Express `Response` om het resultaat terug naar de client te sturen.
     */
    public async login(req: Request, res: Response): Promise<void> {
        const { email, password } = req.body as LoginRequestBody;

        await this.handleRequest(res, async () => {
            const user: User = await this._userService.login(email, password);
            return {
                message: "Login successful",
                userId: user.user_id,
                email: user.email,
            };
        });
    }
}
