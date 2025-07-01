import { ErrorAPI } from "@api/errors/errorHandler";
import { DatabaseService } from "@api/services/DatabaseService";
import { PoolConnection } from "mysql2/promise";

/**
 * Een generieke basisrepository die standaard databasefunctionaliteiten biedt.
 */
export abstract class BaseRepository {
    protected constructor(protected readonly db: DatabaseService) {}

    /**
     * Voer een query uit met foutafhandeling, zonder transactie.
     * @param query De SQL-querystring.
     * @param params De parameters voor de query.
     * @returns Het resultaat van de query.
     */
    protected async executeQuery<T>(query: string, ...params: unknown[]): Promise<T> {
        const connection: PoolConnection = await this.db.openConnection();
        try {
            const result: Awaited<T> = await this.db.query<T>(connection, query, ...params);
            return result;
        }
        catch (error) {
            throw new ErrorAPI(500, (error as Error).message);
        }
        finally {
            connection.release();
        }
    }

    /**
     * Voer een transactie uit, inclusief rollback en release.
     * @param action De actie die uitgevoerd moet worden in de transactie.
     * @returns Het resultaat van de actie.
     */
    protected async withTransaction<T>(action: (conn: PoolConnection) => Promise<T>): Promise<T> {
        const connection: PoolConnection = await this.db.openConnection();

        try {
            await connection.beginTransaction();
            const result: Awaited<T> = await action(connection);
            await connection.commit();
            return result;
        }
        catch (error) {
            await connection.rollback();
            throw new ErrorAPI(500, (error as Error).message);
        }
        finally {
            connection.release();
        }
    }
}
