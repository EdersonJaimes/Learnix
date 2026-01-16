import "../styles/Home.css";
import { Link } from "react-router-dom";
import Estudiantes from "../assets/Estudiantes.jpg";
import Online from "../assets/Online.jpg";
import User1 from "../assets/ab1.jpg";
import User2 from "../assets/ab2.jpg";
import User3 from "../assets/ab3.jpg";
import Comments from "../components/Comments"; 

function Home() {
  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero-text">
          <h1>Descubre los mejores cursos en línea</h1>
          <p>
            Aprende nuevas habilidades con instructores expertos y a tu propio ritmo.
          </p>
          <div className="hero-buttons">
            <Link to="/register" className="btn btn-primary">
              Empieza ahora
            </Link>
            <Link to="/about" className="btn btn-secondary">
              Más información
            </Link>
          </div>
        </div>
        <div className="hero-image">
          <img src={Estudiantes} alt="Estudiantes aprendiendo" />
        </div>
      </section>

      {/* Beneficios */}
      <section className="benefits">
        <h2>¿Por qué elegirnos?</h2>
        <div className="benefits-grid">
          <div className="benefit-card">
            <span>⏰</span>
            <h3>Aprende a tu ritmo</h3>
            <p>Acceso ilimitado a tus cursos en cualquier momento.</p>
          </div>
          <div className="benefit-card">
            <span>🎓</span>
            <h3>Certificados</h3>
            <p>Recibe certificados al completar tus cursos.</p>
          </div>
          <div className="benefit-card">
            <span>🌍</span>
            <h3>Acceso global</h3>
            <p>Estudia desde cualquier lugar del mundo.</p>
          </div>
        </div>
      </section>

      {/* Imagen + texto */}
      <section className="info-section">
        <div className="info-image">
          <img src={Online} alt="Aprendizaje online" />
        </div>
        <div className="info-text">
          <h2>Aprende con los mejores instructores</h2>
          <p>
            Nuestra plataforma cuenta con expertos en cada área para que aprendas
            con contenidos de calidad.
          </p>
        </div>
      </section>

      {/* Testimonios */}
        <section className="testimonials">
        <h2>Lo que opinan nuestros estudiantes</h2>
        <div className="testimonials-row">
            <div className="testimonial-card">
            <img src={User1} alt="Usuario 1" />
            <p>"Una experiencia increíble, los cursos son muy completos."</p>
            <span>⭐⭐⭐⭐⭐</span>
            </div>
            <div className="testimonial-card">
            <img src={User2} alt="Usuario 2" />
            <p>"Aprendí a mi ritmo y conseguí mi certificado rápido."</p>
            <span>⭐⭐⭐⭐</span>
            </div>
            <div className="testimonial-card">
            <img src={User3} alt="Usuario 3" />
            <p>"La plataforma es fácil de usar y los profesores son geniales."</p>
            <span>⭐⭐⭐⭐⭐</span>
            </div>
        </div>
        </section>


      {/* Comentarios */}
      <section className="comments">
  
        <Comments /> {/* 👈 aquí ya se renderiza el formulario con Mongo */}
      </section>


      {/* Footer */}
      <footer className="footer">
        <p>© 2025 Learnix. Todos los derechos reservados.</p>
        <div className="footer-links">
        </div>
      </footer>
    </div>
  );
}

export default Home;