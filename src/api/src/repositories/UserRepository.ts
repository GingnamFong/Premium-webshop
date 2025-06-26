import { DatabaseService } from "@api/services/DatabaseService";
import { User } from "@shared/types";
import { PoolConnection, ResultSetHeader } from "mysql2/promise";

export class UserRepository {
    /**
     * Maak een nieuwe instantie van UserRepository aan.
     * @param db De database service voor het uitvoeren van queries.
     */
    public constructor(private readonly db: DatabaseService) {}

    /**
     * Zoek een gebruiker op basis van het e-mailadres.
     * @param email Het e-mailadres van de gebruiker.
     * @returns De gevonden gebruiker of null als er geen gebruiker gevonden is.
     */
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

    /**
     * Maak een nieuwe gebruiker aan in de database.
     * @param user Een gedeeltelijk User-object met de gegevens voor de nieuwe gebruiker.
     * @returns Het ID van de nieuw aangemaakte gebruiker.
     * @throws Error als de transactie mislukt.
     */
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
