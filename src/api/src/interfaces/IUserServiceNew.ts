import { User } from "@shared/types";

@Interface
export abstract class IUserServiceNew {
    public abstract getUser(userId: number): Promise<User>;
    public abstract createUser(firstName: string, lastName: string, email: string, password: string): Promise<boolean>;
}
