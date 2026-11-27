import { useMemo, useState } from 'react';
import { CURSOS } from '../data/cetproData';
import { AwardIcon, CheckCircleIcon, ClockIcon, CloseIcon, SearchIcon } from './Icons';

const ESTADO_MAP = {
  abierta: { label: 'Inscripciones Abiertas', className: 'badge-success' },
  ultimos_cupos: { label: 'Últimos Cupos', className: 'badge-warning' },
  proximo: { label: 'Próximo Inicio', className: 'badge-neutral' },
};

export function Cursos({ onSelectCurso }) {
  const [categoriaActiva, setCategoriaActiva] = useState('Todos');
  const [busqueda, setBusqueda] = useState('');
  const [cursoModal, setCursoModal] = useState(null);

  const categorias = useMemo(
    () => ['Todos', ...new Set(CURSOS.map((curso) => curso.categoria))],
    []
  );

  const cursosFiltrados = useMemo(() => {
    const query = busqueda.trim().toLowerCase();
    return CURSOS.filter((curso) => {
      const coincideCategoria =
        categoriaActiva === 'Todos' || curso.categoria === categoriaActiva;
      const coincideTexto =
        !query ||
        curso.titulo.toLowerCase().includes(query) ||
        curso.descripcion.toLowerCase().includes(query) ||
        curso.categoria.toLowerCase().includes(query);
      return coincideCategoria && coincideTexto;
    });
  }, [categoriaActiva, busqueda]);

  const handleInscribirDesdeModal = (curso) => {
    setCursoModal(null);
    onSelectCurso(curso.id);
    const section = document.getElementById('inscripciones');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="cursos" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Oferta Formativa</span>
          <h2 className="section-title">Nuestros Cursos como CETPRO PJG</h2>
          <p className="section-subtitle">
            Programas modulares diseñados para aprender haciendo. Explora las especialidades,
            revisa sus módulos y verifica cuáles tienen vacantes disponibles.
          </p>
        </div>

        <div className="filters-bar">
          <div className="filter-pills" role="tablist" aria-label="Filtrar cursos por categoría">
            {categorias.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={categoriaActiva === cat}
                className={`filter-pill ${categoriaActiva === cat ? 'active' : ''}`}
                onClick={() => setCategoriaActiva(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="search-box">
            <SearchIcon size={17} />
            <input
              type="search"
              placeholder="Buscar curso..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              aria-label="Buscar curso"
            />
          </div>
        </div>

        {cursosFiltrados.length === 0 ? (
          <div className="empty-state">
            <p>No encontramos cursos que coincidan con tu búsqueda.</p>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                setCategoriaActiva('Todos');
                setBusqueda('');
              }}
            >
              Mostrar todos los cursos
            </button>
          </div>
        ) : (
          <div className="cards-grid">
            {cursosFiltrados.map((curso) => {
              const estado = ESTADO_MAP[curso.estado] || ESTADO_MAP.abierta;
              return (
                <article key={curso.id} className="course-card">
                  <div className="course-card-top">
                    <span className="course-category">{curso.categoria}</span>
                    <span className={`badge ${estado.className}`}>{estado.label}</span>
                  </div>

                  <h3 className="course-title">{curso.titulo}</h3>
                  <p className="course-desc">{curso.descripcion}</p>

                  <div className="course-meta">
                    <span>
                      <ClockIcon size={15} />
                      {curso.duracion}
                    </span>
                    <span>
                      <AwardIcon size={15} />
                      Turno: {curso.turno}
                    </span>
                  </div>

                  <div className="course-card-footer">
                    <span className="vacantes-text">
                      {curso.estado === 'proximo'
                        ? 'Pre-reserva disponible'
                        : `${curso.vacantes} vacantes disponibles`}
                    </span>

                    <div className="course-actions">
                      <button
                        type="button"
                        className="btn btn-ghost"
                        onClick={() => setCursoModal(curso)}
                      >
                        Ver temario
                      </button>
                      <a
                        href="#inscripciones"
                        className="btn btn-primary btn-sm"
                        onClick={() => onSelectCurso(curso.id)}
                      >
                        Inscribirme
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {cursoModal && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-curso-title"
          onClick={() => setCursoModal(null)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <span className="course-category">{cursoModal.categoria}</span>
                <h3 id="modal-curso-title" className="modal-title">
                  {cursoModal.titulo}
                </h3>
              </div>
              <button
                type="button"
                className="modal-close"
                aria-label="Cerrar ventana"
                onClick={() => setCursoModal(null)}
              >
                <CloseIcon />
              </button>
            </div>

            <p className="modal-desc">{cursoModal.descripcion}</p>

            <div className="modal-info-grid">
              <div>
                <span>Duración</span>
                <strong>{cursoModal.duracion}</strong>
              </div>
              <div>
                <span>Turnos</span>
                <strong>{cursoModal.turno}</strong>
              </div>
              <div>
                <span>Certificación</span>
                <strong>{cursoModal.certificacion}</strong>
              </div>
            </div>

            <div className="modal-modules">
              <h4>Módulos de aprendizaje:</h4>
              <ul>
                {cursoModal.modulos.map((mod) => (
                  <li key={mod}>
                    <CheckCircleIcon size={16} />
                    <span>{mod}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setCursoModal(null)}
              >
                Cerrar
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => handleInscribirDesdeModal(cursoModal)}
              >
                Pre-inscribirme en este curso
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

