/**
 * Custom error class voor het afhandelen van fouten met een HTTP-statuscode.
 * Wordt gebruikt om errors te voorzien van een statuscode en een boodschap.
 */
export class errorHandler extends Error {
    /**
     * Maakt een nieuwe errorHandler aan.
     * @param statusCode De HTTP-statuscode die hoort bij deze fout.
     * @param message Het foutbericht dat de oorzaak van de fout beschrijft.
     */
    public constructor(public statusCode: number, message: string) {
        super(message);
        this.name = "errorHandler";
        Error.captureStackTrace(this, this.constructor);
    }
}
