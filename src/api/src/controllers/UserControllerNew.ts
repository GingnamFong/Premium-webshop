import { Request, Response } from "express";
import { User } from "@shared/types";
import { UserServiceNew } from "@api/services/UserServiceNew";
import { IUserServiceNew } from "@api/interfaces/IUserServiceNew";

export class UserControllerNew {
    private readonly _userService: IUserServiceNew = new UserServiceNew();

    public async getUser(req: Request, res: Response): Promise<void> {
        const id: number = parseInt(req.params.id);

        try {
            const user: User = await this._userService.getUser(id);
            res.json(user);
        }
        catch (error) {
            res.status(404).json({ error: (error as Error).message });
        }
    }

    public async createUser(req: Request, res: Response): Promise<void> {
        const firstName: string = req.params.firstName;
        const lastName: string = req.params.lastName;
        const email: string = req.params.email;
        const password: string = req.params.password;
        console.log(firstName);
        try {
            const createUser: boolean = await this._userService.createUser(firstName, lastName, email, password);
            console.log(firstName);
            res.json(createUser);
            console.log(firstName);
        }
        catch (error) {
            res.status(404).json({ error: (error as Error).message });
        }
    }
}
