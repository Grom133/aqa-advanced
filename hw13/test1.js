const axios = require("axios");

const api = axios.create({
    baseURL: "https://jsonplaceholder.typicode.com",
    timeout: 5000,
});

api.interceptors.request.use((config) => {console.log(`REQUEST: ${config.method.toUpperCase()} ${config.baseURL}${config.url}`);
        return config;
    },
    (error) => {
        console.error("REQUEST ERROR:", error.message);
        return Promise.reject(error);
    }
);

api.interceptors.response.use((response) => {console.log(`RESPONSE: ${response.status}`);
        return response;
    },
    (error) => {
        if (error.response) {
            console.error(
                `RESPONSE ERROR: ${error.response.status}`
            );
        } else {
            console.error("NETWORK ERROR:", error.message);
        }
        return Promise.reject(error);
    }
);

async function runTests() {
    try {
        const todoResponse = await api.get("/todos/1");

        if (todoResponse.status !== 200) {
            throw new Error("GET /todos/1: wrong status");
        }

        if (todoResponse.data.id !== 1) {
            throw new Error("GET /todos/1: wrong id");
        }

        console.log("GET /todos/1 passed");

        const userResponse = await api.get("/users/1");

        if (userResponse.status !== 200) {
            throw new Error("GET /users/1: wrong status");
        }

        if (!userResponse.data.email) {
            throw new Error("GET /users/1: email missing");
        }

        console.log("GET /users/1 passed");

        const postsResponse = await api.get("/posts");

        if (postsResponse.status !== 200) {
            throw new Error("GET /posts: wrong status");
        }

        if (!Array.isArray(postsResponse.data)) {
            throw new Error("GET /posts: data is not array");
        }

        console.log("GET /posts passed");

        const newPost = {
            title: "Test title",
            body: "Test body",
            userId: 1,
        };

        const postResponse = await api.post("/posts", newPost);

        if (postResponse.status !== 201) {
            throw new Error("POST /posts: wrong status");
        }

        if (postResponse.data.title !== newPost.title) {
            throw new Error("POST /posts: title mismatch");
        }

        console.log("POST /posts passed");

        const newTodo = {
            title: "Test todo",
            completed: false,
            userId: 1,
        };

        const todoPostResponse = await api.post("/todos", newTodo);

        if (todoPostResponse.status !== 201) {
            throw new Error("POST /todos: wrong status");
        }

        if (todoPostResponse.data.completed !== false) {
            throw new Error("POST /todos: completed mismatch");
        }

        console.log("POST /todos passed");

        console.log("\nAll API tests passed successfully");
    } catch (error) {
        console.error("\nTest failed");
        console.error(error.message);
    }
}

runTests();