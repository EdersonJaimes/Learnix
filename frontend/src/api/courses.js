// src/api/courses.js
import api from "./axios";

// Helper para obtener headers con token
const authHeaders = () => {
  const token = localStorage.getItem("token");
  return {
    Authorization: `Bearer ${token}`,
  };
};

// Obtener cursos
export const getCourses = async () => {
  const token = localStorage.getItem("token");
  console.log("TOKEN al pedir cursos:", token);
  const res = await api.get("/courses", {
    headers: { Authorization: `Bearer ${token}` },
  });
  console.log("/courses -> res.data:", res.data);
  return res.data;
};


// Crear curso
export const createCourse = async (data) => {
  const res = await api.post("/courses", data, { headers: authHeaders() });
  return res.data;
};

// Actualizar curso
export const updateCourse = async (id, data) => {
  const res = await api.put(`/courses/${id}`, data, { headers: authHeaders() });
  return res.data;
};

// Eliminar curso
export const deleteCourse = async (id) => {
  const res = await api.delete(`/courses/${id}`, { headers: authHeaders() });
  return res.data;
};

// Agregar curso al carrito
export const addToCart = async (courseId, titulo) => {
  const res = await api.post(
    "/cart",
    { courseId, titulo },
    { headers: authHeaders() }
  );
  return res.data; // backend debería devolver { msg: "...", ... }
};
