const { requestWithError } = require("./api");

describe("Error handling test", () => {
    test("should throw correct error message for invalid URL", async () => {
        await expect(requestWithError())
            .rejects
            .toThrow("Request failed with status 404");
    });
});