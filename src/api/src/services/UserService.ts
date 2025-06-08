import { IUserService } from "@api/interfaces/IUserService";
import { User } from "@shared/types";
import { DatabaseService } from "@api/services/DatabaseService";
import { PoolConnection } from "mysql2/promise";

type UserQueryResult = {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    rankId: number;
    created_at: Date;
};

function adjustToLocalTime(date: Date): Date {
    const localTime: Date | undefined = new Date(date.getTime() - (date.getTimezoneOffset() * 60000));
    return localTime;
}
function formatDateToMySQL(date: Date): string {
    return date.toISOString().slice(0, 19).replace("T", " ");
}

export class UserService implements IUserService {
    private _id: number | undefined;
    private _firstName: string | undefined;
    private _lastName: string | undefined;
    private _email: string | undefined;
    private _password: string | undefined;
    private _rankId: number | undefined;
    private _createdAt: Date | undefined;

    public constructor(id?: number, firstName?: string, lastName?: string, email?: string, password?: string, rankId?: number, createdAt?: Date) {
        this._id = id;
        this._firstName = firstName;
        this._lastName = lastName;
        this._email = email;
        this._password = password;
        this._rankId = rankId;
        this._createdAt = createdAt;
    }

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

    public async create(): Promise<boolean> {
        const connection: PoolConnection = await this._dbService.openConnection();
        if (this.createdAt) {
            const localTime: Date = adjustToLocalTime(this.createdAt);
            const formattedDate: string = formatDateToMySQL(localTime);

            try {
                const query: string = `INSERT INTO user (first_name, last_name, email, password, created_at) VALUES ("${this.firstName}", "${this.lastName}",  "${this.email}",  "${this.password}", "${formattedDate}",)`;
                const result: UserQueryResult[] = await this._dbService.query<UserQueryResult[]>(connection, query);

                if (result.length === 0) {
                    throw new Error("Gebruiker is niet correct aangemaakt.");
                    return false;
                }

                return true;
            }
            finally {
                connection.release();
            }
        }
        else
            return false;
    }

    public get id(): number | undefined {
        return this._id;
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

    public get rankId(): number | undefined {
        return this._rankId;
    }

    public get createdAt(): Date | undefined {
        return this._createdAt;
    }

    public set createdAt(createdAt: Date | undefined) {
        this._createdAt = createdAt;
    }
}

// 2bc14c216cf64edebeb3677e10fe6c76
