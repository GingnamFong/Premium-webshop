// @api/controllers/LoginController.ts
import { Request, Response } from "express";
import { ILoginService } from "@api/interfaces/ILoginService";
import { LoginService } from "@api/services/LoginService";

export class LoginController {
    private readonly _loginService: ILoginService = new LoginService();

    public async login(req: Request, res: Response): Promise<void> {
        const { email, password } = req.body;

        if (!email || !password) {
            res.status(400).json({ error: "Email en wachtwoord zijn verplicht." });
            return;
        }

        try {
            const user = await this._loginService.authenticate(email, password);

            if (!user) {
                res.status(401).json({ error: "Ongeldige inloggegevens." });
                return;
            }

            const sessionKey = this.generateSessionKey();

            res.status(200).json({
                sessionKey,
                userData: {
                    id: user.id,
                    username: `${user.first_name.toLowerCase()}.${user.last_name.toLowerCase()}`, // optional field
                    first_name: user.first_name,
                    last_name: user.last_name,
                    email: user.email,
                }
            });
        } catch (error) {
            res.status(500).json({ error: "Er is iets misgegaan tijdens het inloggen." });
        }
    }

    private generateSessionKey(): string {
        return Math.random().toString(36).substring(2) + Date.now().toString(36);
    }
}
