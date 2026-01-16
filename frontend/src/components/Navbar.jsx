import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { avatars } from "../components/AvatarSelector";

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, [token]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <Link to="/" className="navbar-logo">
          Lear<span className="logo-highlight">nix</span>
        </Link>

        {/* Botón hamburguesa */}
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Links */}
        <div className={`navbar-links ${menuOpen ? "active" : ""}`}>
          <Link to="/">Inicio</Link>
          <Link to="/courses">Cursos</Link>
          <Link to="/cart">Carrito</Link>

          {/* Si el usuario es admin, mostramos botón extra */}
          {user?.role === "admin" && (
            <Link to="/create-course" className="admin-btn">
              Crear Curso
            </Link>
          )}

          {!token ? (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Registro</Link>
            </>
          ) : (
            <div className="navbar-user">
              <img
                src={user?.avatar || "/assets/avatar1.png"}
                alt="avatar"
                className="navbar-avatar"
              />
              <span>{user?.name}</span>
              <button onClick={handleLogout} className="logout-btn">
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
