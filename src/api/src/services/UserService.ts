import { IUserService } from "@api/interfaces/IUserService";
import { UserRepository } from "../repositories/UserRepository";
import { LoginDTO, RegisterDTO, User } from "@shared/types";
import { ErrorAPI } from "../errors/errorHandler";
import bcrypt from "bcryptjs";

export class UserService implements IUserService {
    public constructor(private readonly _userRepo: UserRepository) {}

    /**
     * Registreer een nieuwe gebruiker.
     * @param data - De gegevens die nodig zijn om een gebruiker te registreren.
     * @returns Een Promise die het geregistreerde gebruiker object retourneert.
     * @throws {ErrorAPI} 500 - fout als het emailadres al in gebruik is of een onverwachte serverfout optreedt.
     */
    public async register(data: RegisterDTO): Promise<User> {
        try {
            const { first_name, last_name, email, password } = data;

            // Check of de gebruiker al bestaat
            const userExists: User | null = await this._userRepo.findByEmail(email);
            if (userExists) {
                throw new ErrorAPI(500, "Email bestaat al!");
            }

            // Wachtwoord hashen
            const hashedPassword: string = await bcrypt.hash(password, 10);

            // Gebruiker aanmaken
            const userId: number = await this._userRepo.create({
                first_name,
                last_name,
                email,
                password: hashedPassword,
            });

            // Retourneer de gebruiker zonder wachtwoord
            return {
                user_id: userId,
                first_name,
                last_name,
                email,
                rank_id: null,
            } as User;
        }
        catch (error) {
            console.error(error);
            throw new ErrorAPI(500, (error as Error).message);
        }
    }

    /**
     * Logt een gebruiker in.
     * @param data - De login gegevens van de gebruiker.
     * @returns Een Promise die `true` teruggeeft als de login succesvol is, anders `false`.
     * @throws {ErrorAPI} 500 - Fout als het emailadres nog niet in gebruik is of wachtwoord niet correct is ingevuld of als er een onverwachte serverfout optreedt.
     */
    public async login(data: LoginDTO): Promise<boolean> {
        try {
            const user: User | null = await this._userRepo.findByEmail(data.email);
            if (!user) {
                throw new ErrorAPI(500, "Email bestaat niet!");
            }

            const passwordMatch: boolean = await bcrypt.compare(data.password, user.password);
            if (!passwordMatch) {
                throw new ErrorAPI(500, "Wachtwoord is niet correct!");
            }

            return true;
        }
        catch (error) {
            console.error(error);
            throw new ErrorAPI(500, (error as Error).message);
        }
    }
}
