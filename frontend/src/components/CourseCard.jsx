import "../styles/Cursostyle.css";

function CourseCard({ course, onAdd }) {
  return (
    <div className="course-card">
      {/* Imagen */}
      <div className="course-image-container">
        <img
          src={course.imageUrl}
          alt={course.titulo}
          className="course-image"
        />
      </div>

      {/* Info */}
      <div className="course-info">
        <h3>{course.titulo}</h3>
        <p>{course.descripcion}</p>

        <p><strong>Categoría:</strong> {course.categoria}</p>
        <p><strong>Nivel:</strong> {course.Nivel}</p>
        <p><strong>Duración:</strong> {course.durarion || "No especificada"}</p>
        <p><strong>Instructor:</strong> {course.instructor}</p>
        <p><strong>Estudiantes inscritos:</strong> {course.Estudiantes_Inscritos}</p>
        <p><strong>Fecha de creación:</strong> {new Date(course.Fecha_Creación).toLocaleDateString()}</p>

        {/* Precio */}
        <div className="course-price">
          <strong>Precio:</strong> ${course.precio}
        </div>

        {/* Lecciones */}
        {course.lecciones && course.lecciones.length > 0 && (
          <div className="course-lessons">
            <p className="lessons-title">📖 Lecciones:</p>
            <ul>
              {course.lecciones.map((lec, idx) => (
                <li key={idx}>
                  <strong>{lec.title}</strong>
                  {lec.videoUrl && (
                    <a href={lec.videoUrl} target="_blank" rel="noopener noreferrer">
                      Ver video
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Botón */}
        <button onClick={() => onAdd(course)}>
          Agregar al carrito
        </button>
      </div>
    </div>
  );
}
export default CourseCard;
