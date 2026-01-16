import express from "express";
import Comment from "../models/Comment.js";

const router = express.Router();

// Obtener todos los comentarios
router.get("/", async (req, res) => {
  try {
    const comments = await Comment.find().sort({ date: -1 });
    res.json(comments);
  } catch (err) {
    res.status(500).json({ error: "Error al obtener comentarios" });
  }
});

// Crear comentario
router.post("/", async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;
    const newComment = new Comment({ name, email, phone, message });
    await newComment.save();
    res.status(201).json(newComment);
  } catch (err) {
    res.status(400).json({ error: "Error al guardar el comentario" });
  }
});

export default router;
