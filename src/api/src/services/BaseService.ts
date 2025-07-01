import { ErrorAPI } from "@api/errors/errorHandler";
/**
 * Basis service class die standaard error handling en repository injectie afhandelt.
 * Kan uitgebreid worden of als template gebruikt worden voor nieuwe services.
 *
 * @template TRepo - Het type repository dat deze service gebruikt.
 */
export abstract class BaseService<TRepo> {
    protected readonly repo: TRepo;

    /**
     * Maakt een nieuwe service aan met de gegeven repository.
     * @param repo - De repository die database- of andere operaties uitvoert.
     */
    public constructor(repo: TRepo) {
        this.repo = repo;
    }

    /**
     * Helper functie om async repository calls veilig uit te voeren met error handling.
     * @param fn - Een async functie die de repository operatie uitvoert.
     * @returns Het resultaat van de functie.
     * @throws {ErrorAPI} 500 - Geeft fout weer tijdens een proces.
     */
    protected async execute<T>(fn: () => Promise<T>): Promise<T> {
        try {
            return await fn();
        }
        catch (error) {
            console.error(error);
            throw new ErrorAPI(500, (error as Error).message);
        }
    }
}
