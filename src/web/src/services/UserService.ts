import { AuthSuccessResponse, ErrorResponse } from "@shared/types";

export class UserService {
    public async login(email: string, password: string): Promise<AuthSuccessResponse> {
        const response: Response = await fetch(`${VITE_API_URL}login`, {
            method: "POST",
            credentials: "include",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ email, password }),
        });

        if (!response.ok) {
            const data: ErrorResponse = await response.json() as ErrorResponse;
            throw new Error(data.error || "Login failed");
        }

        return await response.json() as AuthSuccessResponse;
    }

    public async register(first_name: string, last_name: string, email: string, password: string): Promise<AuthSuccessResponse> {
        const response: Response = await fetch(`${VITE_API_URL}register`, {
            method: "POST",
            credentials: "include",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ first_name, last_name, email, password }),
        });

        if (!response.ok) {
            const data: ErrorResponse = await response.json() as ErrorResponse;
            throw new Error(data.error || "Registration failed");
        }

        return await response.json() as AuthSuccessResponse;
    }
}
