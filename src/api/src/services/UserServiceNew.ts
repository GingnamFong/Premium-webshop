import { User } from "@shared/types";
import { DatabaseService } from "@api/services/DatabaseService";
import { PoolConnection } from "mysql2/promise";
import { IUserServiceNew } from "@api/interfaces/IUserServiceNew";

type UserQueryResult = {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    rankId: number;
    created_at: Date;
};

export class UserServiceNew implements IUserServiceNew {
    private _dbService: DatabaseService = new DatabaseService();
    private _firstName: string | undefined;
    private _lastName: string | undefined;
    private _email: string | undefined;
    private _password: string | undefined;
    public constructor(firstName?: string, lastName?: string, email?: string, password?: string) {
        this._firstName = firstName;
        this._lastName = lastName;
        this._email = email;
        this._password = password;
    }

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

    public async createUser(firstName: string, lastName: string, email: string, password: string): Promise<boolean> {
        const connection: PoolConnection = await this._dbService.openConnection();
        try {
            const query: string = `INSERT INTO user (first_name, last_name, email, password) VALUES ('${firstName}', '${lastName}',  '${email}',  '${password}')`;
            const result: UserQueryResult[] = await this._dbService.query<UserQueryResult[]>(connection, query, firstName, lastName, email, password);
            if (result.length === 0) {
                throw new Error("Gebruiker is niet correct aangemaakt.");
            }

            return true;
        }
        finally {
            console.log("check");
            connection.release();
        }
    }

    public get firstName(): string | undefined {
        return this._firstName;
    }

    public set firstName(firstName: string | undefined) {
        this._firstName = firstName;
    }

    public get lastName(): string | undefined {
        return this._lastName;
    }

    public set lastName(lastName: string | undefined) {
        this._lastName = lastName;
    }

    public get email(): string | undefined {
        return this._email;
    }

    public set email(email: string | undefined) {
        this._email = email;
    }

    public get password(): string | undefined {
        return this._password;
    }

    public set password(password: string | undefined) {
        this._password = password;
    }
}
