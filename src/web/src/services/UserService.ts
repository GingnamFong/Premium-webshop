import { User } from "@shared/types";

export class UserService {
    public async getUser(userId: number): Promise<User> {
        const response: Response = await fetch(`${VITE_API_URL}user/${userId}`, {
            credentials: "include",
        });

        return await response.json() as User;
    }

    public async createUser(firstName: string, lastName: string, email: string, password: string): Promise<boolean> {
        const response: Response = await fetch(`${VITE_API_URL}register`, {
            credentials: "include",
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ firstName, lastName, email, password }),
        });
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }

        return await response.json() as boolean;
    }
}
