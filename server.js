import dotenv from "dotenv";        
import cors from "cors";            
import express from "express";      
import mongoose from "mongoose";    
import path from "path";             // 👈 Para rutas de archivos
import { fileURLToPath } from "url"; // 👈 Necesario porque usas ESModules

import authRoutes from "./routes/auth.js";     
import courseRoutes from "./routes/courses.js";
import cartRoutes from "./routes/cart.js";
import commentRoutes from "./routes/comments.js";

dotenv.config();                  
const app = express();

// Necesario para resolver __dirname en ESModules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas de la API
app.use("/api/auth", authRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/comments", commentRoutes);

// Servir el frontend (dist de Vite)
app.use(express.static(path.join(__dirname, "frontend/dist")));

// Redirigir cualquier ruta que no sea de API a index.html (React Router)
app.get(/.*/, (req, res) => {
  res.sendFile(path.join(__dirname, "frontend/dist", "index.html"));
});

// Conexión a MongoDB y arranque del servidor
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ Conectado a MongoDB");
    app.listen(process.env.PORT, () =>
      console.log(`🚀 Servidor en http://localhost:${process.env.PORT}`)
    );
  })
  .catch(err => console.error("❌ Error Mongo:", err));
