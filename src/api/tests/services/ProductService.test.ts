import { describe, test, expect, beforeEach, vi, Mock } from "vitest";
import { ProductService } from "../../src/services/ProductService";
import { ProductRepository } from "../../src/repositories/ProductRepository";
import { DatabaseService } from "../../src/services/DatabaseService";
import { Product } from "@shared/types";
import { PoolConnection } from "mysql2/promise";

describe("ProductService", () => {
    let mockDbService: Partial<DatabaseService> & {
        query: Mock;
        openConnection: Mock;
    };
    let mockConnection: Partial<PoolConnection>;
    let productRepo: ProductRepository;
    let productService: ProductService;

    beforeEach(() => {
        mockConnection = {
            release: vi.fn(),
        };

        mockDbService = {
            query: vi.fn(),
            openConnection: vi.fn().mockResolvedValue(mockConnection),
        };

        productRepo = new ProductRepository(mockDbService as unknown as DatabaseService);
        productService = new ProductService(productRepo);
    });

    test("haalt alle product edities op", async () => {
        const fakeProducts: Product[] = [
            {
                product_id: 1,
                title: "Game A",
                editions: "standard",
                price: 50,
                cover: "cover1.jpg",
                banner: "banner1.jpg",
                body_header: "Header A",
                body_description: "Beschrijving A",
                editions_visible: true,
            },
            {
                product_id: 2,
                title: "Game B",
                editions: "collectors",
                price: 70,
                cover: "cover2.jpg",
                banner: "banner2.jpg",
                body_header: "Header B",
                body_description: "Beschrijving B",
                editions_visible: true,
            },
            {
                product_id: 3,
                title: "Game C",
                editions: "premium",
                price: 90,
                cover: "cover3.jpg",
                banner: "banner3.jpg",
                body_header: "Header C",
                body_description: "Beschrijving C",
                editions_visible: true,
            },
        ];

        mockDbService.query.mockResolvedValue(fakeProducts as unknown as Product[]);

        const result: Product[] = await productService.getAllEditions();

        expect(mockDbService.openConnection).toHaveBeenCalled();
        expect(mockDbService.query).toHaveBeenCalledWith(
            mockConnection,
            expect.stringContaining("WHERE editions IN")
        );
        expect(mockConnection.release).toHaveBeenCalled();
        expect(result).toEqual(fakeProducts);
    });
});
