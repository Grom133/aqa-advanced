const axios = require("axios");

async function getUser(userId) {
    try {
        const response = await axios.get(
            `https://jsonplaceholder.typicode.com/users/${userId}`
        );

        return response.data;
    } catch (error) {
        if (error.response) {
            throw new Error(`API Error: ${error.response.status}`);
        }

        if (error.request) {
            throw new Error("Network Error");
        }

        throw new Error("Unexpected Error");
    }
}

module.exports = { getUser };