const axios = require("axios");

async function requestWithHeadersAndParams() {
    return axios.get(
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
}

module.exports = { requestWithHeadersAndParams };