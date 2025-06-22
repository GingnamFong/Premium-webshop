import { IUserService } from "@api/interfaces/IUserService";
import { UserRepository } from "../repositories/UserRepository";
import { LoginDTO, RegisterDTO, User } from "@shared/types";
import { errorHandler } from "../errors/errorHandler";
import bcrypt from "bcryptjs";

export class UserService implements IUserService {
    public constructor(private readonly _userRepo: UserRepository) {}

    public async register(data: RegisterDTO): Promise<User> {
        const { first_name, last_name, email, password } = data;

        const userExists: User | null = await this._userRepo.findByEmail(email);
        if (userExists) throw new errorHandler(400, "Email bestaat al!");

        const hashedPassword: string = await bcrypt.hash(password, 10);
        const userId: number = await this._userRepo.create({
            first_name,
            last_name,
            email,
            password: hashedPassword,
        });

        return {
            user_id: userId,
            first_name,
            last_name,
            email,
            password: hashedPassword,
            rank_id: null,
        };
    }

    public async login(data: LoginDTO): Promise<User> {
        const user: User | null = await this._userRepo.findByEmail(data.email);

        if (!user) {
            throw new errorHandler(401, "Onjuiste email of wachtwoord");
        }

        const passwordMatch: boolean = await bcrypt.compare(data.password, user.password);

        if (!passwordMatch) {
            throw new errorHandler(401, "Onjuiste email of wachtwoord");
        }

        return user;
    }
}
