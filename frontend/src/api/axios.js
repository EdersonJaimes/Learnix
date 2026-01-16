import axios from "axios";

// Crear instancia de Axios con URL base del backend
const api = axios.create({
  baseURL: "http://localhost:4000/api", // Dirección del backend
});

// Interceptor para añadir token JWT automáticamente a cada petición
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
