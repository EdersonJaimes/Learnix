import express from "express";
import bcrypt from "bcrypt";  // Para encriptar y comparar contraseñas
import jwt from "jsonwebtoken"; // Para generar y verificar tokens JWT
import User from "../models/User.js"; // Modelo de usuario
import { authMiddleware } from "../middleware/authMiddleware.js"; // Middleware de autenticación
const router = express.Router();

// /register: crea usuario nuevo con contraseña encriptada.

// /login: valida credenciales y devuelve JWT.

// /me: devuelve datos del usuario autenticado.

// Registro de usuario
router.post("/register", async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    
    // Verificar si el usuario ya existe
    const userExist = await User.findOne({ email });
    if (userExist) {
      return res.status(400).json({ msg: "El usuario ya existe" });
    }

    // Validar que el rol sea válido si se proporciona
    if (role && !["user", "admin"].includes(role)) {
      return res.status(400).json({ msg: "Rol no válido" });
    }

    // Encriptar la contraseña
    const hashedPass = await bcrypt.hash(password, 10);
    
    // Crear nuevo usuario
    const newUser = new User({ 
      name, 
      email, 
      password: hashedPass,
      role: role || "user"  // Usar el rol proporcionado o "user" por defecto
    }); 
    
    await newUser.save();

    // Crear token JWT
    const token = jwt.sign(
      { id: newUser._id, role: newUser.role },
      process.env.JWT_SECRET, 
      { expiresIn: "1h" }
    );

    res.json({
      msg: "Usuario registrado exitosamente",
      token,
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role
      }
    });
  } catch (err) {
    console.error("Error en registro:", err);
    res.status(500).json({ error: err.message });
  }
});

// Login de usuario
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ msg: "Credenciales inválidas" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ msg: "Credenciales inválidas" });

    // Incluimos el rol en el token
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.json({
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// Perfil del usuario (requiere autenticación)
router.get("/me", authMiddleware, async (req, res) => {
  const user = await User.findById(req.user.id).select("-password"); 
  // Busca usuario por id y excluye la contraseña
  res.json(user);
});

export default router;
