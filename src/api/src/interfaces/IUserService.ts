import { LoginDTO, RegisterDTO, User } from "@shared/types";

@Interface
export abstract class IUserService {
    public abstract register(data: RegisterDTO): Promise<User>;
    public abstract login(data: LoginDTO): Promise<boolean>;
}
