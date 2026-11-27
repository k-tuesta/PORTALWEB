import { useMemo, useState } from 'react';
import { ACTIVIDADES } from '../data/cetproData';
import { CalendarIcon, ClockIcon, MapPinIcon } from './Icons';

export function Actividades() {
  const [tipoActivo, setTipoActivo] = useState('Todas');

  const tipos = useMemo(
    () => ['Todas', ...new Set(ACTIVIDADES.map((act) => act.tipo))],
    []
  );

  const actividadesFiltradas = useMemo(() => {
    if (tipoActivo === 'Todas') return ACTIVIDADES;
    return ACTIVIDADES.filter((act) => act.tipo === tipoActivo);
  }, [tipoActivo]);

  return (
    <section id="actividades" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Vida Institucional</span>
          <h2 className="section-title">Mis Actividades como CETPRO PJG</h2>
          <p className="section-subtitle">
            Participamos activamente en la formación integral de nuestros estudiantes mediante ferias
            productivas, talleres abiertos, jornadas de proyección social y ceremonias.
          </p>
        </div>

        <div className="filters-bar">
          <div className="filter-pills" role="tablist" aria-label="Filtrar actividades por tipo">
            {tipos.map((tipo) => (
              <button
                key={tipo}
                type="button"
                role="tab"
                aria-selected={tipoActivo === tipo}
                className={`filter-pill ${tipoActivo === tipo ? 'active' : ''}`}
                onClick={() => setTipoActivo(tipo)}
              >
                {tipo}
              </button>
            ))}
          </div>
        </div>

        <div className="activities-grid">
          {actividadesFiltradas.map((actividad) => (
            <article
              key={actividad.id}
              className={`activity-card ${actividad.destacado ? 'activity-card-featured' : ''}`}
            >
              <div className="activity-top">
                <span className="badge badge-primary">{actividad.tipo}</span>
                {actividad.destacado && (
                  <span className="badge badge-success">Próxima Actividad</span>
                )}
              </div>

              <h3 className="activity-title">{actividad.titulo}</h3>
              <p className="activity-desc">{actividad.descripcion}</p>

              <div className="activity-meta">
                <span>
                  <CalendarIcon size={15} />
                  {actividad.fecha}
                </span>
                <span>
                  <ClockIcon size={15} />
                  {actividad.hora}
                </span>
                <span>
                  <MapPinIcon size={15} />
                  {actividad.lugar}
                </span>
              </div>

              <div className="activity-impact">
                <strong>Impacto:</strong> {actividad.impacto}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

