// src/pages/Courses.jsx
import { useState, useEffect } from "react";
import { getCourses } from "../api/courses";
import "../styles/Cursostyle.css";

function Courses() {
  const [courses, setCourses] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const data = await getCourses();
        console.log("getCourses -> respuesta:", data);

        // Aceptamos varias formas que pueda devolver la API
        if (Array.isArray(data)) {
          setCourses(data);
          setError("");
        } else if (data && Array.isArray(data.courses)) {
          setCourses(data.courses);
          setError("");
        } else if (data && data.msg) {
          // Si viene un mensaje (ej. "Token requerido" u otro)
          setCourses([]);
          setError(data.msg);
        } else {
          // Por seguridad: si no es array, lo convertimos a vacío
          setCourses([]);
          setError("");
        }
      } catch (err) {
        console.error("Error al cargar cursos:", err);
        // intenta recuperar mensaje del backend
        const msg = err?.response?.data?.msg || err?.response?.data?.error || err.message;
        setError(msg || "❌ Error: necesitas iniciar sesión");
        setCourses([]);
      }
    };
    fetchCourses();
  }, []);

  return (
    <div className="courses-wrapper">
      {error && <div className="error-message">{error}</div>}

      <div className="courses-grid">
        {Array.isArray(courses) && courses.length > 0 ? (
          courses.map((course, idx) => (
            <div key={course._id || idx} className="course-card">
              <div className="course-image-container">
                <img
                  src={course.imageUrl}
                  alt={course.titulo}
                  className="course-image"
                />
              </div>

              <div className="course-info">
                <h3>{course.titulo}</h3>
                <p className="course-description">{course.descripcion}</p>
                <p className="course-price">${course.precio}</p>

                <div className="course-meta">
                  <span>📂 {course.categoria}</span>
                  <span>🎯 {course.Nivel}</span>
                  {course.durarion && <span>⏱ {course.durarion}</span>}
                </div>

                <p className="course-instructor">👨‍🏫 {course.instructor}</p>
                <p className="course-students">
                  👥 {course.Estudiantes_Inscritos} estudiantes
                </p>

                {course.lecciones && course.lecciones.length > 0 && (
                  <div className="course-lessons">
                    <strong>Lecciones:</strong>
                    <ul>
                      {course.lecciones.map((lesson, i) => (
                        <li key={i}>
                          {lesson.title}
                          {lesson.videoUrl && (
                            <a href={lesson.videoUrl} target="_blank" rel="noreferrer">
                              Ver video
                            </a>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <button>Inscribirme</button>
              </div>
            </div>
          ))
        ) : (
          // Mensaje amable cuando no hay cursos
          <div className="no-courses">
            {error ? (
              <p>{error}</p>
            ) : (
              <p>No hay cursos disponibles por el momento.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Courses;
