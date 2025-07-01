import { PoolConnection, Pool, createPool, Connection, PoolOptions } from "mysql2/promise";

/**
 * Pool of database connections
 *
 * @remarks Purposely placed outside of the class below to treat the connection pool as a singleton
 */
let connectionPool: Pool | undefined;

/**
 * Get the connection pool
 *
 * @remarks Will initialize the connection pool the first time this function is called
 */
function getConnectionPool(): Pool {
    if (!connectionPool) {
        connectionPool = createPool({
            host: process.env.DB_HOST,
            port: parseInt(process.env.DB_PORT as string),
            database: process.env.DB_DATABASE,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            connectionLimit: parseInt(process.env.DB_CONNECTION_LIMIT as string),
        });
    }

    return connectionPool;
}
/**
 * Service to communicate with a pre-configured database
 */
export class DatabaseService {
    /**
     * Opens a connection to a pre-configured database
     *
     * @remarks Do not forget to `release()` the connection when you are done with it
     *
     * @returns Connection to the database
     */
    private static instance: DatabaseService | null;
    private readonly pool: Pool;

    /**
     * Private constructor zodat alleen de klasse zelf een instantie kan maken (singleton pattern).
     *
     * @param pool De database pool die gebruikt wordt voor verbindingen.
     */
    private constructor(pool: Pool) {
        this.pool = pool;
    }

    /**
     * Geeft de singleton-instantie van de `DatabaseService`.
     *
     * Als er nog geen instantie bestaat, wordt er één aangemaakt met vooraf ingestelde databaseconfiguratie.
     *
     * @returns De singleton-instantie van de `DatabaseService`.
     */
    public static getInstance(): DatabaseService {
        if (this.instance === null) {
            const config: PoolOptions = {
                host: "localhost",
                user: "root",
                password: "password",
                database: "your_database",
                waitForConnections: true,
                connectionLimit: 10,
            };
            const pool: Pool = createPool(config); // pool lokaal aangemaakt
            this.instance = new DatabaseService(pool);
        }
        return this.instance;
    }

    /**
     * Opent een nieuwe databaseverbinding via een externe poolbron.
     *
    * @returns Een Promise met een actieve databaseverbinding.
     */
    public openConnection(): Promise<PoolConnection> {
        return getConnectionPool().getConnection();
    }

    /**
     * Haalt een nieuwe verbinding uit de interne pool van deze instantie.
     *
     * @returns Een Promise met een nieuwe `PoolConnection`.
     */
    public async getConnection(): Promise<PoolConnection> {
        return this.pool.getConnection();
    }

    /**
     * Use an existing connection to execute a query
     *
     * @template T Optional type to use for the query result, `unknown` if omitted.
     *
     * @param connection Connection to the database
     * @param query Query, optionally a prepared statement, to execute on the database.
     * @param values Optional values to use for the prepared statement
     *
     * @returns Query result of type {@link T}
     */
    public async query<T = unknown>(
        connection: Connection,
        query: string,
        ...values: unknown[]
    ): Promise<T> {
        const [queryResult] = await connection.query(query, values);

        return queryResult as T;
    }
}
