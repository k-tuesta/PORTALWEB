import { CETPRO_INFO, CURSOS, ENROLLMENT_STATUS } from '../data/cetproData';
import { ArrowRightIcon, AwardIcon, BookOpenIcon, CalendarIcon, CheckCircleIcon } from './Icons';

export function Hero() {
  const cursosAbiertos = CURSOS.filter((c) => c.estado !== 'proximo').length;

  return (
    <section id="inicio" className="hero">
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="hero-badges">
            <span className={`badge ${ENROLLMENT_STATUS.activas ? 'badge-success' : 'badge-warning'}`}>
              <span className="pulse-dot" />
              {ENROLLMENT_STATUS.activas
                ? `Inscripciones Activas • ${ENROLLMENT_STATUS.periodo}`
                : 'Convocatoria en preparación'}
            </span>
          </div>

          <h1 className="hero-title">
            Impulsa tu talento en <span className="text-gradient">{CETPRO_INFO.nombre}</span>
          </h1>

          <p className="hero-description">
            {CETPRO_INFO.lema} Conoce nuestros cursos técnicos modulares, entérate de nuestras
            actividades institucionales y asegura tu vacante hoy mismo.
          </p>

          <div className="hero-cta">
            <a href="#cursos" className="btn btn-primary">
              <BookOpenIcon size={18} />
              Ver Cursos Disponibles
            </a>
            <a href="#inscripciones" className="btn btn-secondary">
              Estado de Inscripciones
              <ArrowRightIcon size={17} />
            </a>
          </div>

          <div className="hero-stats">
            <div className="stat-item">
              <strong>{CURSOS.length}</strong>
              <span>Especialidades técnicas</span>
            </div>
            <div className="stat-item">
              <strong>{cursosAbiertos}</strong>
              <span>Cursos con matrícula abierta</span>
            </div>
            <div className="stat-item">
              <strong>100%</strong>
              <span>Enfoque práctico y certificado</span>
            </div>
          </div>
        </div>

        <div className="hero-card-wrapper">
          <div className="hero-card">
            <div className="hero-card-header">
              <div>
                <span className="hero-card-label">Resumen Institucional</span>
                <h2 className="hero-card-title">¿Qué encontrarás aquí?</h2>
              </div>
              <span className="badge badge-primary">2026</span>
            </div>

            <ul className="hero-feature-list">
              <li>
                <span className="feature-icon">
                  <BookOpenIcon size={18} />
                </span>
                <div>
                  <strong>Cursos como CETPRO</strong>
                  <p>Módulos ocupacionales con certificación oficial y horarios flexibles.</p>
                </div>
              </li>
              <li>
                <span className="feature-icon">
                  <CalendarIcon size={18} />
                </span>
                <div>
                  <strong>Actividades CETPRO PJG</strong>
                  <p>Ferias productivas, talleres abiertos, proyección social y ceremonias.</p>
                </div>
              </li>
              <li>
                <span className="feature-icon">
                  <CheckCircleIcon size={18} />
                </span>
                <div>
                  <strong>Inscripciones Activas</strong>
                  <p>
                    {ENROLLMENT_STATUS.activas
                      ? `Matrícula abierta hasta el ${ENROLLMENT_STATUS.fechaCierreInscripciones}.`
                      : 'Consulta las fechas de la próxima convocatoria.'}
                  </p>
                </div>
              </li>
              <li>
                <span className="feature-icon">
                  <AwardIcon size={18} />
                </span>
                <div>
                  <strong>Certificación Modular</strong>
                  <p>Respaldo formativo orientado al empleo y emprendimiento local.</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

