import { useEffect, useState } from "react";
import { getProfile } from "../api/auth";
import "../styles/Perfil.css"; 
import AvatarSelector from "../components/AvatarSelector";// 👈 nuevo componente

function Profile() {
  const [user, setUser] = useState(null);
  const [avatar, setAvatar] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await getProfile();
        setUser(data);
        setAvatar(data.avatar || ""); // si ya viene del backend
      } catch (err) {
        setError("Inicia Sesión Para Cargar Tu Perfil.");
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleAvatarChange = (newAvatar) => {
    setAvatar(newAvatar);
    // 🔹 Aquí puedes llamar a tu backend para guardar el avatar elegido
    // await updateProfile({ avatar: newAvatar });
  };

  if (loading) return <p className="profile-loading">Cargando perfil...</p>;
  if (error) return <p className="profile-error">{error}</p>;

  return (
    <div className="profile-container">
      <h2 className="profile-title">👤 Perfil del usuario</h2>
      {user ? (
        <div className="profile-info">
          <img 
            src={avatar || "/assets/avatars/avatar1.png"} 
            alt="Avatar"
            className="profile-avatar"
          />
          <p><strong>Nombre:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Rol:</strong> {user.role}</p>

          <h3 className="avatar-title">Elige tu avatar:</h3>
          <AvatarSelector onSelect={handleAvatarChange} />
        </div>
      ) : (
        <p>No se encontró información del usuario.</p>
      )}
    </div>
  );
}

export default Profile;
