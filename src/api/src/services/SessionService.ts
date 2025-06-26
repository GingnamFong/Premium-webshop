import { ISessionService } from "@api/interfaces/ISessionService";
import { PoolConnection, ResultSetHeader } from "mysql2/promise";
import { DatabaseService } from "./DatabaseService";
import { errorHandler } from "../errors/errorHandler";

type SessionQueryResult = {
    id: string;
    userId: number;
    created: Date;
};

/**
 * Service voor het beheren van gebruikerssessies.
 * Verantwoordelijk voor creëren, ophalen en verwijderen van sessies in de database.
 */
export class SessionService implements ISessionService {
    private static readonly OneMinuteInMilliseconds = 60_000;
    private static readonly ExpirationTimeInMinutes = 1;

    private readonly _databaseService: DatabaseService = new DatabaseService();

    /**
     * Maakt een nieuwe sessie aan voor een gebruiker.
     * @param userId Het ID van de gebruiker waarvoor de sessie wordt aangemaakt.
     * @returns Het nieuwe sessie-ID als string, of undefined als het aanmaken mislukt.
     * @throws errorHandler Bij een fout tijdens het aanmaken van de sessie.
     */
    public async createSession(userId: number): Promise<string | undefined> {
        const connection: PoolConnection = await this._databaseService.openConnection();

        try {
            const sessionId: string = crypto.randomUUID();

            const result: ResultSetHeader = await this._databaseService.query<ResultSetHeader>(
                connection,
                `
                INSERT INTO session (id, userId)
                VALUES (?, ?)
                `,
                sessionId,
                userId
            );

            return result.affectedRows > 0 ? sessionId : undefined;
        }
        catch (error: unknown) {
            if (error instanceof Error) {
                throw new errorHandler(500, `Fout bij aanmaken sessie: ${error.message}`);
            }
            throw new errorHandler(500, "Fout bij aanmaken sessie: onbekende fout");
        }
        finally {
            connection.release();
        }
    }

    /**
     * Haalt het gebruikers-ID op behorende bij een sessie-ID.
     * Controleert ook of de sessie nog geldig is (niet verlopen).
     * @param sessionId Het ID van de sessie.
     * @returns Het gebruikers-ID als number, of undefined als de sessie niet bestaat of verlopen is.
     * @throws errorHandler Bij een fout tijdens het ophalen van de sessie.
     */
    public async getUserIdBySession(sessionId: string): Promise<number | undefined> {
        const connection: PoolConnection = await this._databaseService.openConnection();

        try {
            const result: SessionQueryResult[] = await this._databaseService.query<SessionQueryResult[]>(
                connection,
                `
                SELECT id, userId, created
                FROM session
                WHERE id = ?
                `,
                sessionId
            );

            if (result.length !== 1) {
                return undefined;
            }

            const session: SessionQueryResult = result[0];

            // Controleer of de sessie verlopen is
            if (
                Date.now() - session.created.getTime() >
                SessionService.ExpirationTimeInMinutes * SessionService.OneMinuteInMilliseconds
            ) {
                // Verwijder verlopen sessie
                await this.deleteSession(session.id);

                return undefined;
            }

            // Sessie geldig, retourneer userId
            return session.userId;
        }
        catch (error: unknown) {
            if (error instanceof Error) {
                throw new errorHandler(500, `Fout bij ophalen gebruiker sessie: ${error.message}`);
            }
            throw new errorHandler(500, "Fout bij ophalen gebruiker sessie: onbekende fout");
        }
        finally {
            connection.release();
        }
    }

    /**
     * Verwijdert een sessie op basis van het sessie-ID.
     * @param sessionId Het ID van de te verwijderen sessie.
     * @returns true als de sessie succesvol verwijderd is, false anders.
     * @throws errorHandler Bij een fout tijdens het verwijderen van de sessie.
     */
    public async deleteSession(sessionId: string): Promise<boolean> {
        const connection: PoolConnection = await this._databaseService.openConnection();

        try {
            const result: ResultSetHeader = await this._databaseService.query<ResultSetHeader>(
                connection,
                `
                DELETE FROM session
                WHERE id = ?
                `,
                sessionId
            );

            return result.affectedRows > 0;
        }
        catch (error: unknown) {
            if (error instanceof Error) {
                throw new errorHandler(500, `Fout bij verwijderen sessie: ${error.message}`);
            }
            throw new errorHandler(500, "Fout bij verwijderen sessie: onbekende fout");
        }
        finally {
            connection.release();
        }
    }

    /**
     * Verwijdert alle sessies die verlopen zijn.
     * Gebruikt de ingestelde expiratie tijd om te bepalen welke sessies verwijderd moeten worden.
     * @throws errorHandler Bij een fout tijdens het verwijderen van verlopen sessies.
     */
    public async deleteExpiredSessions(): Promise<void> {
        const connection: PoolConnection = await this._databaseService.openConnection();

        try {
            await this._databaseService.query<ResultSetHeader>(
                connection,
                `
                DELETE FROM session
                WHERE created < ?
                `,
                new Date(
                    Date.now() - SessionService.ExpirationTimeInMinutes * SessionService.OneMinuteInMilliseconds
                )
            );
        }
        catch (error: unknown) {
            if (error instanceof Error) {
                throw new errorHandler(500, `Fout bij verwijderen verlopen sessies: ${error.message}`);
            }
            throw new errorHandler(500, "Fout bij verwijderen verlopen sessies: onbekende fout");
        }
        finally {
            connection.release();
        }
    }
}
