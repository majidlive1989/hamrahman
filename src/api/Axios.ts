import axios from "axios";
const api = axios.create({
  baseURL: "https://api.example.com",
  headers: { "Content-Type": "application/json" },
});
// اختیاری: interceptors برای token و error handling
api.interceptors.response.use(
  (res) => res,
  (err) => {
    console.error(err);
    return Promise.reject(err);
  }
);
export default api;
