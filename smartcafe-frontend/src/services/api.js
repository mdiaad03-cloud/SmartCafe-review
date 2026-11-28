import axios from "axios";
// Shared axios client configured with the backend base URL.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});
export default api;
