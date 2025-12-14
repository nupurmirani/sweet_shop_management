import axios from "axios";

const getBaseURL = () => {
  return import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";
};

const api = axios.create({
  baseURL: getBaseURL(),
});

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const registerUser = (email, password) =>
  api.post("/api/auth/register", { email, password }).then((r) => r.data);

export const loginUser = (email, password) =>
  api.post("/api/auth/login", { email, password }).then((r) => r.data);

export const getSweets = () =>
  api
    .get("/api/sweets", { headers: getAuthHeaders() })
    .then((r) => r.data);

export const searchSweets = (params = {}) => {
  const queryParams = new URLSearchParams();
  if (params.name) queryParams.append("name", params.name);
  if (params.category) queryParams.append("category", params.category);
  if (params.min_price !== undefined) queryParams.append("min_price", params.min_price);
  if (params.max_price !== undefined) queryParams.append("max_price", params.max_price);
  
  const queryString = queryParams.toString();
  const url = `/api/sweets/search${queryString ? `?${queryString}` : ""}`;
  
  return api.get(url, { headers: getAuthHeaders() }).then((r) => r.data);
};

export const createSweet = (sweetData) =>
  api
    .post("/api/sweets", sweetData, { headers: getAuthHeaders() })
    .then((r) => r.data);

export const updateSweet = (id, sweetData) =>
  api
    .put(`/api/sweets/${id}`, sweetData, { headers: getAuthHeaders() })
    .then((r) => r.data);

export const deleteSweet = (id) =>
  api
    .delete(`/api/sweets/${id}`, { headers: getAuthHeaders() })
    .then((r) => r.data);

export const purchaseSweet = (id) =>
  api
    .post(`/api/sweets/${id}/purchase`, {}, { headers: getAuthHeaders() })
    .then((r) => r.data);

export const restockSweet = (id, quantity) =>
  api
    .post(
      `/api/sweets/${id}/restock`,
      { quantity },
      { headers: getAuthHeaders() }
    )
    .then((r) => r.data);

export default api;
