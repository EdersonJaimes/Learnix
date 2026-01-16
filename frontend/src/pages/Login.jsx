import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../api/auth";
import "../styles/Login.css";
import Fond from "../assets/Fondo.jpg";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // 👇 Aquí usamos la función login que ya guarda el token en localStorage
      const data = await login(email, password);

      console.log("Respuesta del login:", data); // 👈 aquí puedes debuggear
      navigate("/courses"); // redirigir a cursos
    } catch (err) {
      console.error(err);
      setError("Error al iniciar sesión");
    }
  };

  return (
    <div className="login-wrapper">
      {/* LADO IZQUIERDO (imagen) */}
      <div className="login-image">
        <img src={Fond}/>
      </div>

      {/* LADO DERECHO (formulario) */}
      <div className="login-container">
        <form onSubmit={handleSubmit} className="login-form">
          <div className="login-icon">🔒</div>
          <h2>Log in</h2>
          <p className="subtitle">Sign in to your account</p>

          {error && <p className="error-message">{error}</p>}

          <input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">Ingresar</button>

          <p className="register-link">
            ¿Aún no tienes cuenta?{" "}
            <a href="/register">Regístrate</a>
          </p>
        </form>
      </div>
    </div>
  );
}



export default Login;
