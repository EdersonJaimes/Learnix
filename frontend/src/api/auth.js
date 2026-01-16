import api from "./axios"; // Instancia de axios configurada con baseURL

// 🔹 Login de usuario
export const login = async (email, password) => {
  const res = await api.post("/auth/login", { email, password });

  if (res.data.token) {
    // Guardamos token y usuario
    localStorage.setItem("token", res.data.token);

    // Si tu backend devuelve el usuario directamente en login:
    if (res.data.user) {
      localStorage.setItem("user", JSON.stringify(res.data.user));
    } else {
      // Si no lo devuelve, hacemos la petición al perfil
      const profileRes = await api.get("/auth/me", {
        headers: { Authorization: `Bearer ${res.data.token}` },
      });
      localStorage.setItem("user", JSON.stringify(profileRes.data));
    }
  }

  return res.data;
};

// 🔹 Registro de usuario
export const register = async (name, email, password, avatar) => {
  const res = await api.post("/auth/register", {
    name,
    email,
    password,
    avatar,
  });

  // 👉 OPCIÓN 1: si tu backend devuelve token al registrarse
  if (res.data.token) {
    localStorage.setItem("token", res.data.token);

    if (res.data.user) {
      localStorage.setItem("user", JSON.stringify(res.data.user));
    } else {
      const profileRes = await api.get("/auth/me", {
        headers: { Authorization: `Bearer ${res.data.token}` },
      });
      localStorage.setItem("user", JSON.stringify(profileRes.data));
    }
  }

  // 👉 OPCIÓN 2: si el backend NO devuelve token en register
  // En este caso, simplemente retorna la respuesta
  // y luego rediriges al login desde el frontend.

  return res.data;
};

// 🔹 Obtener perfil del usuario autenticado
export const getProfile = async () => {
  const token = localStorage.getItem("token");
  const res = await api.get("/auth/me", {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};
