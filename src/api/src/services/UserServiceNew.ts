import { User } from "@shared/types";
import { DatabaseService } from "@api/services/DatabaseService";
import { PoolConnection, ResultSetHeader } from "mysql2/promise";
import { IUserServiceNew } from "@api/interfaces/IUserServiceNew";

export class UserServiceNew implements IUserServiceNew {
    private _dbService: DatabaseService = new DatabaseService();

    public async getUser(userId: number): Promise<User> {
        const connection: PoolConnection = await this._dbService.openConnection();

        try {
            const query: string = "SELECT * FROM user WHERE user_id = ?";
            const result: User[] = await this._dbService.query<User[]>(connection, query, userId);

            if (result.length === 0) {
                throw new Error(`Gebruiker met ID ${userId} niet gevonden.`);
            }

            return result[0];
        }
        finally {
            connection.release();
        }
    }

    public async createUser(firstName: string, lastName: string, email: string, password: string): Promise<User> {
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
            console.log(result);

            return {
                firstName,
                lastName,
                email,
                password,
            };
        }

        finally {
            connection.release();
        }
    }
}
