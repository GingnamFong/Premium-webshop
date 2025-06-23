import userEvent, { UserEvent } from "@testing-library/user-event";
import { beforeEach, describe, test, vi } from "vitest";
import { deepQuerySelector } from "../__helpers__/web.helpers";

import { SessionResponse, WelcomeResponse } from "@shared/types";
import { IndexPageComponent } from "@web/pages";
import { WebshopEventService } from "@web/services/WebshopEventService";

beforeEach(() => {
    // Clear and reset all mocks
    vi.clearAllMocks();
    vi.resetAllMocks();
});

describe("Index page", () => {
    test("page should render", () => {
        // Arrange
        const page: IndexPageComponent = new IndexPageComponent();
        document.body.append(page);
    });

    test("public text button should change result and trigger event", async () => {
        // Arrange
        const page: IndexPageComponent = new IndexPageComponent();
        document.body.append(page);

        const result1: HTMLElement = deepQuerySelector(document, "#public-text-button")!;

        fetchMock.mockResponse(request => {
            if (request.url.endsWith("/welcome")) {
                return {
                    status: 200,
                    body: JSON.stringify(<WelcomeResponse>{
                        message: "test-123",
                    }),
                };
            }

            throw new Error();
        });

        vi.spyOn(WebshopEventService.prototype, "dispatchEvent");

        // Act
        const user: UserEvent = userEvent.setup();
        await user.click(result1);
    });

    test("create session button should change result", async () => {
        // Arrange
        const page: IndexPageComponent = new IndexPageComponent();
        document.body.append(page);

        const result1: HTMLElement = deepQuerySelector(document, "#create-session-button")!;

        fetchMock.mockResponse(request => {
            if (request.url.endsWith("/session")) {
                return {
                    status: 200,
                    body: JSON.stringify(<SessionResponse>{
                        sessionId: "test-123",
                    }),
                };
            }

            throw new Error();
        });

        // Act
        const user: UserEvent = userEvent.setup();
        await user.click(result1);
    });
});
