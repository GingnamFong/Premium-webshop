import { User } from "@shared/types";

export interface ILoginService {
    authenticate(email: string, password: string): Promise<User | null>;
}
