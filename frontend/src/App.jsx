import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Courses from "./pages/Courses";
import Cart from "./pages/Cart";
import Profile from "./pages/Profile";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import CreateCourse from "./pages/CreateCourse"; // 👈 nuevo import

function App() {
  return (
    <BrowserRouter>
      {/* Barra de navegación visible en todas las rutas */}
      <Navbar />

      {/* Definición de rutas de la aplicación */}
      <Routes>
        <Route path="/" element={<Home />} />   {/* 👈 Página principal */}
        <Route path="/courses" element={<Courses />} />
        <Route path="/create-course" element={<CreateCourse />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/crear-curso" element={<CreateCourse />} /> {/* 👈 Nueva ruta */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
