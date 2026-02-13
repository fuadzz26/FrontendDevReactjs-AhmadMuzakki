import axios from "axios";

const api = axios.create({
  baseURL: "https://my-json-server.typicode.com/fuadzz26/restaurant-api",
});

export default api