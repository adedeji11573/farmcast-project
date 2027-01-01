import axios from "axios";
import Cookies from "universal-cookie";

// With no VITE_API_URL set, talk to the backend on whatever machine served
// this page, so it works from this PC (localhost) and from a phone on the
// same Wi-Fi (the PC's network IP), even when that IP changes.
export const BASE_URL =
  import.meta.env.VITE_API_URL ||
  `${window.location.protocol}//${window.location.hostname}:5001/api/v1`;

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use((config) => {
  const cookies = new Cookies();
  const token = cookies.get("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
