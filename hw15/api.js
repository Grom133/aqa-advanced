const axios = require("axios");

async function requestWithError() {
    try {
        await axios.get("https://jsonplaceholder.typicode.com/invalid-endpointt");
    } catch (error) {
        if (error.response) {
            throw new Error(`Request failed with status ${error.response.status}`);
        }

        if (error.request) {
            throw new Error("No response received from server");
        }

        throw new Error(`Unexpected error: ${error.message}`);
    }
}

module.exports = { requestWithError };