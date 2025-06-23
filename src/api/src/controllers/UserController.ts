import { IUserService } from "@api/interfaces/IUserService";
import { User } from "@shared/types";
import { Request, Response } from "express";
import { RegisterDTO, LoginDTO } from "@shared/types";

/**
 * Controller klasse die verantwoordelijk is voor het afhandelen
 * van HTTP-aanvragen gerelateerd aan gebruikers.
 */
export class UserController {
    /**
     * Maakt een nieuwe instantie van UserController aan.
     * @param _userService - Service laag die de gebruikerslogica bevat.
     */
    public constructor(private readonly _userService: IUserService) {}

    /**
     * Registreert een nieuwe gebruiker met de meegegeven gegevens.
     * @param req - Express Request object met registratiegegevens in de body.
     * @param res - Express Response object om de HTTP-respons terug te sturen.
     * @returns Promise<void>
     * @voorbeeld
     * POST /register met body { email: string, password: string, ... }
     */
    public register = async (req: Request, res: Response): Promise<void> => {
        const dataRegister: RegisterDTO = req.body as RegisterDTO;
        const user: User = await this._userService.register(dataRegister);

        res.status(201).json({
            message: "Gebruiker succesvol geregistreerd",
            userId: user.user_id,
        });
    };

    /**
     * Logt een gebruiker in met de opgegeven inloggegevens.
     * @param req - Express Request object met login gegevens in de body.
     * @param res - Express Response object om de HTTP-respons terug te sturen.
     * @returns Promise<void>
     * @voorbeeld
     * POST /login met body { email: string, password: string }
     */
    public login = async (
        req: Request<object, object, LoginDTO>,
        res: Response
    ): Promise<void> => {
        const dataLogin: LoginDTO = req.body;
        const user: User = await this._userService.login(dataLogin);

        res.status(200).json({
            message: "Succesvol ingelogd",
            userId: user.user_id,
            email: user.email,
        });
    };
}
