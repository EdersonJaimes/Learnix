import api from "./axios"; // importa la instancia configurada

// Obtener todos los comentarios
export const getComments = () => api.get("/comments");

// Crear un nuevo comentario
export const createComment = (formData) => api.post("/comments", formData);
