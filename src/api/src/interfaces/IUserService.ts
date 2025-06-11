import { User } from "@shared/types";

@Interface
export abstract class IUserService {
    public abstract register(first_name: string, last_name: string, email: string, password: string): Promise<User>;
    public abstract login(email: string, password: string): Promise<User>;
}
