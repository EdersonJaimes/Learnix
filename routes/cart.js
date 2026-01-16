import express from "express";
import { authMiddleware } from "../middleware/authMiddleware.js"; // Middleware para verificar JWT

const router = express.Router();

//Permite:
//Ver carrito (GET /).
//Agregar curso (POST /add).
//Eliminar curso (DELETE /remove/:courseId).

// Estructura temporal de carritos en memoria: { userId: [ { courseId, title } ] }
let carts = {};

// Obtener carrito del usuario autenticado
router.get("/", authMiddleware, (req, res) => {
  const userId = req.user.id;
  const userCart = carts[userId] || []; // Si no hay carrito, devuelve arreglo vacío
  res.json(userCart);
});

// Agregar curso al carrito
router.post("/add", authMiddleware, (req, res) => {
  const userId = req.user.id;
  const { courseId, title } = req.body;

  if (!carts[userId]) carts[userId] = []; // Inicializa carrito si no existe
  carts[userId].push({ courseId, title }); // Agrega curso al carrito

  res.json({ msg: "Curso agregado al carrito", cart: carts[userId] });
});

// Eliminar curso del carrito
router.delete("/remove/:courseId", authMiddleware, (req, res) => {
  const userId = req.user.id;
  const { courseId } = req.params;

  if (!carts[userId]) return res.status(404).json({ msg: "Carrito vacío" });

  carts[userId] = carts[userId].filter(item => item.courseId !== courseId); 
  // Filtra el curso a eliminar
  res.json({ msg: "Curso eliminado", cart: carts[userId] });
});

export default router;
