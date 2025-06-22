export class errorHandler extends Error {
    public constructor(public statusCode: number, message: string) {
        super(message);
        this.name = "errorHanler";
        Error.captureStackTrace(this, this.constructor);
    }
}
