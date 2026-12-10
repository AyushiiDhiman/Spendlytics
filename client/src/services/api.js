import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

// No accounts / JWT. Each browser gets a random workspace id; the server scopes
// all data to it. Clearing site data creates a fresh, empty workspace.
const getWorkspaceId = () => {
  try {
    let id = localStorage.getItem("spendlytics_workspace");
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem("spendlytics_workspace", id);
    }
    return id;
  } catch {
    return (window.__spx ||= crypto.randomUUID());
  }
};

const api = axios.create({ baseURL: API_BASE_URL });

api.interceptors.request.use((config) => {
  config.headers["x-workspace-id"] = getWorkspaceId();
  return config;
});

export const expenseAPI = {
  list: () => api.get("/expenses"),
  add: (data) => api.post("/expenses", data),
  remove: (id) => api.delete(`/expenses/${id}`),
  summary: () => api.get("/expenses/summary"),
};

export const aiAPI = {
  categorize: (data) => api.post("/ai/categorize", data),
  insights: () => api.get("/ai/insights"),
};

export const errorMessage = (err, fallback) =>
  err.response?.data?.message || (err.request ? "Cannot reach the server. Is it running?" : fallback);

export default api;
