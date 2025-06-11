import { IUserService } from "@api/interfaces/IUserService";
import { UserService } from "@api/services/UserService";
import { Request, Response } from "express";
import { User } from "@shared/types";

export class UserController {
    private readonly _userService: IUserService = new UserService();

    public async register(req: Request, res: Response): Promise<void> {
        const { first_name, last_name, email, password } = req.body;

        try {
            const user: User = await this._userService.register(first_name, last_name, email, password);
            res.status(201).json({ message: "User registered succesfully", userId: user.user_id });
        }
        catch (error) {
            res.status(400).json({ error: (error as Error).message });
        }
    }

    public async login(req: Request, res: Response): Promise<void> {
        const { email, password } = req.body;

        try {
            const user: User = await this._userService.login(email, password);
            res.status(200).json({
                message: "Login successful",
                userId: user.user_id,
                email: user.email });
        }
        catch (error) {
            res.status(400).json({ error: (error as Error).message });
        }
    }
}
