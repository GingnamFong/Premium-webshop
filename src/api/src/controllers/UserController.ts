import { IUserService } from "@api/interfaces/IUserService";
import { User } from "@shared/types";
import { Request, Response } from "express";
import { RegisterDTO, LoginDTO } from "@shared/types";

export class UserController {
    public constructor(private readonly _userService: IUserService) {}

    public register = async (req: Request, res: Response): Promise<void> => {
        const dataRegister: RegisterDTO = req.body as RegisterDTO;
        const user: User = await this._userService.register(dataRegister);
        res.status(201).json({ message: "User registered successfully", userId: user.user_id });
    };

    public login = async (req: Request<object, object, LoginDTO>, res: Response): Promise<void> => {
        const dataLogin: LoginDTO = req.body;
        const user: User = await this._userService.login(dataLogin);
        res.status(200).json({
            message: "Login successful",
            userId: user.user_id,
            email: user.email,
        });
    };
}
