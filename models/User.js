import mongoose from "mongoose";

// Esquema de Mongoose para la colección "User"
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },               // Nombre del usuario (obligatorio)
  email: { type: String, unique: true, required: true }, // Correo único y obligatorio
  password: { type: String, required: true },           // Contraseña (obligatoria)
  role: { type: String, enum: ["user", "admin"], default: "user" } 
  // Rol del usuario, solo puede ser "user" o "admin", por defecto "user"
});

// Exporta el modelo "User" para interactuar con la base de datos
export default mongoose.model("User", userSchema);