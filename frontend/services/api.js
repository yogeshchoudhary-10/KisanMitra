import axios from "axios";

const BASE_URL = "http://<backend-ip>:8000"; // update before integration
const TIMEOUT = 12000;

const client = axios.create({
  baseURL: BASE_URL,
  timeout: TIMEOUT,
  headers: { Accept: "application/json" },
});

// Centralized error wrapper
const safeCall = async (fn) => {
  try {
    const res = await fn();
    return res.data ?? res;
  } catch (err) {
    // Normalized error object
    const message = err?.response?.data?.message || err.message || "Network error";
    throw new Error(message);
  }
};

export const getAdvisory = async ({ query, language = "hi", userId = null }) => {
  return safeCall(() => client.post("/advisory/query", { query, language, userId }));
};

export const detectPest = async ({ image, userId = null }) => {
  if (!image || !image.uri) throw new Error("Invalid image");
  const form = new FormData();
  form.append("file", {
    uri: image.uri,
    name: image.fileName || "upload.jpg",
    type: image.type || "image/jpeg",
  });
  if (userId) form.append("userId", String(userId));
  return safeCall(() =>
    client.post("/advisory/detect", form, { headers: { "Content-Type": "multipart/form-data" } })
  );
};

export const getWeather = async ({ location }) => {
  return safeCall(() => client.get("/alerts/weather", { params: { location } }));
};

export const getMarketPrices = async ({ location, crop } = {}) => {
  return safeCall(() => client.get("/market/prices", { params: { location, crop } }));
};

export const saveUserPreferences = async (prefs) => {
  return safeCall(() => client.post("/user/preferences", prefs));
};

export const getUserPreferences = async (userId) => {
  return safeCall(() => client.get("/user/preferences", { params: { userId } }));
};
