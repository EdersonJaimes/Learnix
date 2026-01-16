import api from "./axios"; // Instancia de Axios con token JWT

// Obtener carrito del usuario autenticado
export const getCart = async () => {
  const res = await api.get("/cart"); // Llama a backend /cart
  return res.data; // Devuelve array de cursos en el carrito
};

// Eliminar curso del carrito
export const removeFromCart = async (courseId) => {
  const res = await api.delete(`/cart/remove/${courseId}`); // Llama a backend /cart/remove/:courseId
  return res.data; // Devuelve mensaje y carrito actualizado
};