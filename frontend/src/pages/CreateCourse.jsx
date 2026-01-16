import { useState } from "react";
import { createCourse } from "../api/courses";
import "../styles/CreateCurso.css";

function CreateCourse() {
  const [formData, setFormData] = useState({
    titulo: "",
    descripcion: "",
    precio: "",
    imageUrl: "",
    categoria: "",
    Nivel: "Básico",
    durarion: "",
    instructor: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createCourse(formData);
      setSuccess("✅ Curso creado con éxito");
      setError("");
      setFormData({
        titulo: "",
        descripcion: "",
        precio: "",
        imageUrl: "",
        categoria: "",
        Nivel: "Básico",
        durarion: "",
        instructor: "",
      });
    } catch (err) {
      setError("❌ Error al crear el curso");
      setSuccess("");
    }
  };

  return (
    <div className="create-course-wrapper">
      <form className="create-course-form" onSubmit={handleSubmit}>
        <h2>Crear nuevo curso</h2>

        {error && <p className="error-message">{error}</p>}
        {success && <p className="success-message">{success}</p>}

        <input
          type="text"
          name="titulo"
          placeholder="Título"
          value={formData.titulo}
          onChange={handleChange}
          required
        />

        <textarea
          name="descripcion"
          placeholder="Descripción"
          value={formData.descripcion}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="precio"
          placeholder="Precio"
          value={formData.precio}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="imageUrl"
          placeholder="URL de la imagen"
          value={formData.imageUrl}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="categoria"
          placeholder="Categoría"
          value={formData.categoria}
          onChange={handleChange}
          required
        />

        <select
          name="Nivel"
          value={formData.Nivel}
          onChange={handleChange}
        >
          <option value="Básico">Básico</option>
          <option value="Intermedio">Intermedio</option>
          <option value="Avanzado">Avanzado</option>
        </select>

        <input
          type="text"
          name="durarion"
          placeholder="Duración"
          value={formData.durarion}
          onChange={handleChange}
        />

        <input
          type="text"
          name="instructor"
          placeholder="Instructor"
          value={formData.instructor}
          onChange={handleChange}
          required
        />

        <button type="submit">Crear curso</button>
      </form>
    </div>
  );
}

export default CreateCourse;
