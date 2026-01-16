import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { register } from "../api/auth";
import "../styles/Register.css";

import avatar1 from "../assets/avatar1.png";
import avatar2 from "../assets/avatar2.png";
import avatar3 from "../assets/avatar3.png";
import avatar4 from "../assets/avatar4.png";
import avatar5 from "../assets/avatar5.png";
import avatar6 from "../assets/avatar6.png";
import avatar7 from "../assets/avatar7.png";
import avatar8 from "../assets/avatar8.png";
import avatar10 from "../assets/avatar10.png";

const avatars = [
  avatar1, avatar2, avatar3, avatar4, avatar5,
  avatar6, avatar7, avatar8, avatar10
];

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [selectedAvatar, setSelectedAvatar] = useState(avatars[0]);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(name, email, password, selectedAvatar);
      navigate("/login");
    } catch (err) {
      setError("Error al registrar usuario");
    }
  };

  return (
    <div className="register-wrapper">
      {/* Lado izquierdo (avatares) */}
      <div className="register-avatars">
        <h3>Elige tu avatar</h3>
       <div className="avatars-container">
  {avatars.map((av, idx) => (
    <img
      key={idx}
      src={av}
      alt={`avatar-${idx + 1}`}
      onClick={() => setSelectedAvatar(av)}
      className={selectedAvatar === av ? "avatar-option selected" : "avatar-option"}
    />
  ))}
</div>

 </div>     

      {/* Lado derecho (formulario) */}
      <div className="register-container">
        <form onSubmit={handleSubmit} className="register-form">
          <div className="register-icon">📝</div>
          <h2>Regístrate</h2>
          <p className="subtitle">Crea tu cuenta para continuar</p>

          {error && <p className="error-message">{error}</p>}

          <input
            type="text"
            placeholder="Tu nombre"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="email"
            placeholder="Correo electrónico"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {/* Muestra el avatar seleccionado */}
          <div className="selected-preview">
            <p>Tu avatar:</p>
            <img src={selectedAvatar} alt="Avatar seleccionado" />
          </div>

          <button type="submit">Registrarme</button>

          <p className="login-link">
            ¿Ya tienes cuenta?{" "}
            <a href="/login">Inicia sesión</a>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Register;
