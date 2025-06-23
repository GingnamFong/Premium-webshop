import { IUserService } from "@api/interfaces/IUserService";
import { UserRepository } from "../repositories/UserRepository";
import { LoginDTO, RegisterDTO, User } from "@shared/types";
import { errorHandler } from "../errors/errorHandler";
import bcrypt from "bcryptjs";

export class UserService implements IUserService {
    public constructor(private readonly _userRepo: UserRepository) {}

    /**
     * Registreer een nieuwe gebruiker.
     * @param data - De gegevens die nodig zijn om een gebruiker te registreren.
     * @returns Een belofte die het geregistreerde gebruiker object retourneert.
     * @throws Een fout als het emailadres al in gebruik is.
     */
    public async register(data: RegisterDTO): Promise<User> {
        const { first_name, last_name, email, password } = data;

        // Check of de gebruiker al bestaat
        const userExists: User | null = await this._userRepo.findByEmail(email);
        if (userExists) throw new errorHandler(400, "Email bestaat al!");

        // Wachtwoord hashen
        const hashedPassword: string = await bcrypt.hash(password, 10);

        // Gebruiker aanmaken
        const userId: number = await this._userRepo.create({
            first_name,
            last_name,
            email,
            password: hashedPassword,
        });

        // Het geretourneerde gebruiker object bevat de basisgegevens van de gebruiker.
        return {
            user_id: userId,
            first_name,
            last_name,
            email,
            password: hashedPassword,
            rank_id: null,
        };
    }

    /**
     * Log een gebruiker in.
     * @param data - De login gegevens van de gebruiker.
     * @returns Een belofte die de gebruiker teruggeeft als de login succesvol is.
     * @throws Een fout als de inloggegevens onjuist zijn.
     */
    public async login(data: LoginDTO): Promise<User> {
        // Check of de gebruiker bestaat
        const user: User | null = await this._userRepo.findByEmail(data.email);
        if (!user) {
            throw new errorHandler(401, "Onjuiste email of wachtwoord");
        }

        // Vergelijk het ingevoerde wachtwoord met het gehashte wachtwoord in de database
        const passwordMatch: boolean = await bcrypt.compare(data.password, user.password);
        if (!passwordMatch) {
            throw new errorHandler(401, "Onjuiste email of wachtwoord");
        }

        // Geeft de gebruiker terug
        return user;
    }
}
