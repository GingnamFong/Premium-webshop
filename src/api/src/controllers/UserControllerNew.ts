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
        // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
        const { firstName, lastName, email, password } = req.body;

        try {
            // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
            const createUser: User = await this._userService.createUser(firstName, lastName, email, password);
            console.log(createUser);
        }
        catch (error) {
            res.status(404).json({ error: (error as Error).message });
        }
    }
}
