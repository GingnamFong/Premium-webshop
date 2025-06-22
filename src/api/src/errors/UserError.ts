export class UserError extends Error {
    public constructor(public statusCode: number, message: string) {
        super(message);
        this.name = "UserError";
        Error.captureStackTrace(this, this.constructor);
    }
}
