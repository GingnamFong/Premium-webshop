// @api/models/UserModel.ts
import { User } from "@shared/types";

// Mock data for now – replace this with a DB call (e.g., PostgreSQL, MySQL)
const mockUsers: User[] = [
    new User(1, "test@example.com", "123456", "Test", "Gebruiker"),
    new User(2, "john@doe.com", "password", "John", "Doe")
];

export class UserModel {
    public static async getUserByEmailAndPassword(email: string, password: string): Promise<User | null> {
        // In a real app, hash the password and compare to hashed version in DB
        const user = mockUsers.find(
            user => user.email === email && user.password === password
        );
        return user || null;
    }
}
