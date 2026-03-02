const axios = require("axios");
const { getUser } = require("./service");

jest.mock("axios");

describe("Mocking Axios in Jest", () => {

    test("should return user data on success", async () => {
        const mockUser = { id: 1, name: "Leanne Graham" };

        axios.get.mockResolvedValue({
            data: mockUser,
        });

        const result = await getUser(1);

        expect(result).toEqual(mockUser);
    });

    test("should throw API error on 404", async () => {
        axios.get.mockRejectedValue({
            response: { status: 404 },
        });

        await expect(getUser(1))
            .rejects
            .toThrow("API Error: 404");
    });

    test("should throw Network Error when no response", async () => {
        axios.get.mockRejectedValue({
            request: {},
        });

        await expect(getUser(1))
            .rejects
            .toThrow("Network Error");
    });

});