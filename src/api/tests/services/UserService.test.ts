import { describe, test, expect, beforeEach, vi, Mock } from "vitest";
import { UserService } from "../../src/services/UserService";
import { UserRepository } from "../../src/repositories/UserRepository";
import { DatabaseService } from "../../src/services/DatabaseService";
import { RegisterDTO, User } from "@shared/types";
import { PoolConnection, ResultSetHeader } from "mysql2/promise";

describe("UserService", () => {
    let mockDbService: Partial<DatabaseService> & {
        query: Mock;
        getConnection: Mock;
    };
    let mockConnection: Partial<PoolConnection>;
    let userRepo: UserRepository;
    let userService: UserService;

    beforeEach(() => {
        mockConnection = {
            beginTransaction: vi.fn(),
            commit: vi.fn(),
            rollback: vi.fn(),
            release: vi.fn(),
        };

        mockDbService = {
            query: vi.fn(),
            getConnection: vi.fn().mockResolvedValue(mockConnection),
        };

        userRepo = new UserRepository(mockDbService as unknown as DatabaseService);
        userService = new UserService(userRepo);
    });

    test("registreert nieuwe gebruiker", async () => {
        // Eerst SELECT (om te kijken of gebruiker bestaat), dan INSERT
        mockDbService.query.mockImplementation((_connection, sql: string) => {
            if (sql.startsWith("SELECT")) {
                return Promise.resolve([]); // Geen gebruiker gevonden
            }
            if (sql.startsWith("INSERT")) {
                return Promise.resolve({
                    insertId: 123,
                    affectedRows: 1,
                    fieldCount: 0,
                    info: "",
                    serverStatus: 2,
                    warningStatus: 0,
                    changedRows: 0,
                } as ResultSetHeader);
            }
            return Promise.resolve([]);
        });

        const user: User = await userService.register({
            first_name: "Jan",
            last_name: "Jansen",
            email: "jan@email.com",
            password: "wachtwoord123",
        });

        expect(user.user_id).toBe(123);
    });
    test("registreert gebruiker faalt door bestaand emailadres", async () => {
    // Simuleer dat gebruiker al bestaat (SELECT geeft resultaat)
        mockDbService.query.mockImplementation((_connection, sql: string) => {
            if (sql.startsWith("SELECT")) {
                return Promise.resolve([{ user_id: 1, email: "jan@email.com" }]);
            }
            return Promise.resolve([]);
        });

        await expect(
            userService.register({
                first_name: "Jan",
                last_name: "Jansen",
                email: "jan@email.com",
                password: "wachtwoord123",
            })
        ).rejects.toThrowError("Email bestaat al!");
    });
    test("registreert gebruiker faalt als email ontbreekt", async () => {
    // Maak een data object zonder email
        const invalidData: Partial<RegisterDTO> = {
            first_name: "Jan",
            last_name: "Jansen",
            // email ontbreekt
            password: "wachtwoord123",
        };

        await expect(userService.register(invalidData as RegisterDTO)).rejects.toThrowError();
    });
});
