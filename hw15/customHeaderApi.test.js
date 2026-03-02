const axios = require("axios");
const { requestWithHeadersAndParams } = require("./customHeaderApi");

jest.mock("axios");

describe("Testing Request Headers and Params", () => {
    test("should send correct headers and params", async () => {
        axios.get.mockResolvedValue({ data: [] });

        await requestWithHeadersAndParams();

        expect(axios.get).toHaveBeenCalledWith(
            "https://jsonplaceholder.typicode.com/posts",
            {
                headers: {
                    "X-Custom-Header": "TestValue",
                    Authorization: "Bearer testtoken",
                },
                params: {
                    userId: 1,
                    _limit: 5,
                },
            }
        );
    });
});