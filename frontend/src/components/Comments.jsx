import { useState } from "react";
import { createComment } from "../api/comments"; // 👈 importas del api

import "../styles/Comments.css";

function Comments() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createComment(formData); // 👈 usamos la función de api/comments
      setSuccess("✅ ¡Gracias por tu mensaje!");
      setFormData({ name: "", email: "", phone: "", message: "" });
    } catch (err) {
      console.error(err);
      setSuccess("❌ Error al enviar el mensaje.");
    }
  };

  return (
    <section className="contact-section">
      <h2>Contáctanos</h2>
      <div className="contact-container">
        {/* Info a la izquierda */}
        <div className="contact-info">
          <p><strong>Dirección:</strong> Av. Los Rosales 122, Madrid</p>
          <p><strong>Email:</strong> info@misitio.com</p>
          <p><strong>Teléfono:</strong> 914-123-456</p>
          <div className="social-links">
            <a href="#">🌐 Facebook</a>
            <a href="#">📷 Instagram</a>
            <a href="#">🐦 Twitter</a>
            <a href="#">💼 LinkedIn</a>
          </div>
        </div>

        {/* Formulario a la derecha */}
        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Nombre"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="phone"
            placeholder="Teléfono"
            value={formData.phone}
            onChange={handleChange}
          />
          <textarea
            name="message"
            placeholder="Escribe tu mensaje aquí..."
            value={formData.message}
            onChange={handleChange}
            required
          />
          <button type="submit" className="btn-send">Enviar</button>
          {success && <p className="success-msg">{success}</p>}
        </form>
      </div>
    </section>
  );
}

export default Comments;
