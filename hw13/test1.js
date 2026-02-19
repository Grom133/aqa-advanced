const axios = require("axios");

const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
  timeout: 5000,
});

api.interceptors.request.use(
  (config) => {
    console.log(
      `REQUEST: ${config.method.toUpperCase()} ${config.baseURL}${config.url}`
    );
    return config;
  },
  (error) => {
    console.error("REQUEST ERROR:", error.message);
    return Promise.reject(error);a
  }
);

api.interceptors.response.use(
  (response) => {
    console.log(
      `RESPONSE: ${response.status}`
    );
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
