import { DatabaseService } from "@api/services/DatabaseService";
import { User } from "@shared/types";
import { PoolConnection, ResultSetHeader } from "mysql2/promise";

export class UserRepository {
    public constructor(private readonly db: DatabaseService) {}

    public async findByEmail(email: string): Promise<User | null> {
        const connection: PoolConnection = await this.db.getConnection();
        try {
            const result: User[] = await this.db.query<User[]>(
                connection,
                "SELECT * FROM user WHERE email = ?",
                email
            );
            return result[0] || null;
        }
        finally {
            connection.release();
        }
    }

    public async create(user: Partial<User>): Promise<number> {
        const connection: PoolConnection = await this.db.getConnection();
        try {
            await connection.beginTransaction();

            const result: ResultSetHeader = await this.db.query<ResultSetHeader>(
                connection,
                "INSERT INTO user (first_name, last_name, email, password, rank_id) VALUES (?, ?, ?, ?, NULL)",
                user.first_name,
                user.last_name,
                user.email,
                user.password
            );

            await connection.commit();
            return result.insertId;
        }
        catch (error) {
            await connection.rollback();
            throw error;
        }
        finally {
            connection.release();
        }
    }
}
