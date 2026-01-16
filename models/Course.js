import mongoose from "mongoose";

const courseSchema = new mongoose.Schema({
  titulo: { type: String, required: true },      // Título
  descripcion: { type: String, required: true },// Descripción
  precio: { type: Number, required: true },      // Precio
  imageUrl: { type: String, required: true },   // Imagen principal

  // 👇 Campos extra
  categoria: { type: String, required: true },   // Categoría (ej: programación, diseño, etc.)
  Nivel: { type: String, enum: ["Básico", "Intermedio", "Avanzado"], default: "Básico" }, 
  durarion: { type: String },                   // Duración (ej: "10 horas", "6 semanas")
  instructor: { type: String, required: true }, // Nombre del profesor
  lecciones: [{                                   // Lista de lecciones
    title: String,
    content: String,
    videoUrl: String,
  }],
  Estudiantes_Inscritos: { type: Number, default: 0 }, // Número de estudiantes inscritos
  Fecha_Creación: { type: Date, default: Date.now }, // Fecha de creación
});

export default mongoose.model("Course", courseSchema);
