import { IUserService } from "@api/interfaces/IUserService";
import { PoolConnection, ResultSetHeader } from "mysql2/promise";
import { DatabaseService } from "./DatabaseService";
import { User } from "@shared/types";

export class UserService implements IUserService {
    private readonly _dbService: DatabaseService = new DatabaseService();

    public async register(firstName: string, lastName: string, email: string, password: string): Promise<User> {
        const connection: PoolConnection = await this._dbService.openConnection();

        try {
            const existingUser: User[] = await this._dbService.query<User[]>(
                connection,
                "SELECT * FROM user WHERE email = ?",
                email
            );

            if (existingUser.length > 0) {
                throw new Error("Email bestaat al!");
            }

            const result: ResultSetHeader = await this._dbService.query<ResultSetHeader>(
                connection,
                `
                INSERT INTO user (first_name, last_name, email, password, rank_id)
                VALUES (?, ?, ?, ?, NULL)
                `,
                firstName,
                lastName,
                email,
                password
            );

            return {
                id: result.insertId,
                first_name: firstName,
                last_name: lastName,
                email,
                password,
                rank_id: null,
            };
        }
        catch (e) {
            throw new Error(`Gebruiker registratie mislukt: ${e}`);
        }
        finally {
            connection.release();
        }
    }

    public async login(email: string, password: string): Promise<User> {
        const connection: PoolConnection = await this._dbService.openConnection();

        try {
            const result: User[] = await this._dbService.query<User[]>(
                connection,
                `SELECT * FROM user 
                WHERE email = ? 
                AND password = ?`,
                email,
                password
            );

            if (result.length !== 1) {
                throw new Error("Onjuiste email en/of wachtwoord");
            }

            return {
                id: result.insertId,
                email,
                password,
            };
        }
        catch (e) {
            throw new Error(`Login mislukt: ${e}`);
        }
        finally {
            connection.release();
        }
    }
}
