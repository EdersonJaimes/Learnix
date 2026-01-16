// routes/courses.js
import express from "express";
import Course from "../models/Course.js";
import { verifyToken, isAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

// Crear curso (solo admin o usuario autenticado, según definas)
router.post("/", verifyToken, async (req, res) => {
  try {
    const newCourse = new Course({
      ...req.body,
      instructor: req.user.username || "Instructor anónimo",
    });

    await newCourse.save();
    res.json({ msg: "Curso creado", course: newCourse });
  } catch (err) {
    res.status(500).json({ msg: "Error al crear curso", error: err.message });
  }
});

// 👉 Obtener todos los cursos
router.get("/", async (req, res) => {
  try {
    const courses = await Course.find();
    res.json(courses); // devuelve array
  } catch (err) {
    res.status(500).json({ msg: "Error al obtener cursos", error: err.message });
  }
});

export default router;
