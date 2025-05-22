import { ILoginService } from "@api/interfaces/ILoginService";
import { User } from "@shared/types";
import { DatabaseService } from "@api/services/DatabaseService";
import { PoolConnection } from "mysql2/promise";
import bcrypt from "bcrypt";

export class LoginService implements ILoginService {
    private _dbService: DatabaseService = new DatabaseService();

    public async login(email: string, password: string): Promise<User> {
        const connection: PoolConnection = await this._dbService.openConnection();

        try {
            const query: string = "SELECT * FROM users WHERE email = ?";
            const users: User[] = await this._dbService.query<User[]>(connection, query, email);

            if (users.length === 0) {
                throw new Error("Gebruiker niet gevonden.");
            }

            const user: User = users[0];

            const isPasswordValid: boolean = await bcrypt.compare(password, user.password);
            if (!isPasswordValid) {
                throw new Error("Ongeldig wachtwoord.");
            }

            return user;
        }
        finally {
            connection.release();
        }
    }

    public async authenticate(email: string, password: string): Promise<User | null> {
        const connection: PoolConnection = await this._dbService.openConnection();

        try {
            const query: string = "SELECT * FROM users WHERE email = ?";
            const users: User[] = await this._dbService.query<User[]>(connection, query, email);

            if (users.length === 0) {
                return null;
            }

            const user: User = users[0];

            const isPasswordValid: boolean = await bcrypt.compare(password, user.password);
            if (!isPasswordValid) {
                return null;
            }

            return user;
        }
        finally {
            connection.release();
        }
    }
}
