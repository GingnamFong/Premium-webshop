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
     * @returns status 200 - Een gebruiker is succesvol toegevoegd aan de database.
     *          status 500 - Een gebruiker is niet correct toegevoegd aan de database en geeft een error weer.
     */
    public register = async (req: Request, res: Response): Promise<void> => {
        const dataRegister: RegisterDTO = req.body as RegisterDTO;
        try {
            const user: User = await this._userService.register(dataRegister);
            res.status(200).json({
                message: "Gebruiker succesvol geregistreerd",
                userId: user.user_id,
            });
        }
        catch (error) {
            res.status(500).json({ error: (error as Error).message });
        }
    };

    /**
     * Logt een gebruiker in met de opgegeven inloggegevens.
     * @param req - Express Request object met login gegevens in de body.
     * @param res - Express Response object om de HTTP-respons terug te sturen.
     * @returns status 200 - Een gebruiker is succesvol ingelogd.
     *          status 500 - Een gebruiker is niet correct ingelogd en geeft een error weer.
     */
    public login = async (req: Request<object, object, LoginDTO>, res: Response): Promise<void> => {
        const dataLogin: LoginDTO = req.body;
        try {
            const user: boolean = await this._userService.login(dataLogin);
            res.status(200).json({
                message: "Succesvol ingelogd",
                result: user,
            });
        }
        catch (error) {
            res.status(500).json({ error: (error as Error).message });
        }
    };
}
