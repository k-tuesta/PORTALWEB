import { useState } from 'react';
import { CURSOS, ENROLLMENT_STATUS } from '../data/cetproData';
import { CheckCircleIcon } from './Icons';

export function Inscripciones({ selectedCursoId, onSelectCurso }) {
  const [formData, setFormData] = useState({
    nombre: '',
    dni: '',
    telefono: '',
    correo: '',
    turno: ENROLLMENT_STATUS.turnos[0],
  });
  const [error, setError] = useState('');
  const [registroExitoso, setRegistroExitoso] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'cursoId') {
      onSelectCurso(value);
      setRegistroExitoso(null);
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.nombre.trim() || !formData.dni.trim() || !formData.telefono.trim()) {
      setError('Por favor completa tu nombre completo, DNI y número de celular.');
      return;
    }

    const cursoSeleccionado = CURSOS.find((c) => c.id === selectedCursoId);
    const codigo = `PJG-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    setRegistroExitoso({
      codigo,
      nombre: formData.nombre.trim(),
      curso: cursoSeleccionado ? cursoSeleccionado.titulo : selectedCursoId,
      turno: formData.turno,
    });
  };

  return (
    <section id="inscripciones" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Admisión y Matrícula</span>
          <h2 className="section-title">¿Hay Inscripciones Activas?</h2>
          <p className="section-subtitle">
            Consulta el estado actual de nuestra convocatoria, revisa los requisitos y registra tu
            pre-inscripción en línea en menos de un minuto.
          </p>
        </div>

        <div className="enrollment-grid">
          <div className="enrollment-status-card">
            <div className={`enrollment-banner ${ENROLLMENT_STATUS.activas ? 'open' : 'closed'}`}>
              <span
                className={`badge ${ENROLLMENT_STATUS.activas ? 'badge-success' : 'badge-warning'}`}
              >
                <span className="pulse-dot" />
                {ENROLLMENT_STATUS.activas
                  ? 'SÍ, INSCRIPCIONES ACTIVAS'
                  : 'INSCRIPCIONES CERRADAS'}
              </span>
              <h3>{ENROLLMENT_STATUS.periodo}</h3>
              <p>
                {ENROLLMENT_STATUS.activas
                  ? ENROLLMENT_STATUS.mensajeActivo
                  : ENROLLMENT_STATUS.mensajeCerrado}
              </p>
            </div>

            <div className="enrollment-dates">
              <div className="date-box">
                <span>Cierre de inscripciones</span>
                <strong>{ENROLLMENT_STATUS.fechaCierreInscripciones}</strong>
              </div>
              <div className="date-box">
                <span>Inicio de clases</span>
                <strong>{ENROLLMENT_STATUS.fechaInicioClases}</strong>
              </div>
            </div>

            <div>
              <h4>Requisitos para matrícula:</h4>
              <ul className="requirements-list">
                {ENROLLMENT_STATUS.requisitos.map((req) => (
                  <li key={req}>
                    <CheckCircleIcon size={17} />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="enrollment-form-card">
            {registroExitoso ? (
              <div className="success-card">
                <div className="success-icon">
                  <CheckCircleIcon size={28} />
                </div>
                <h3>¡Pre-inscripción registrada!</h3>
                <p>
                  Gracias, <strong>{registroExitoso.nombre}</strong>. Hemos reservado tu solicitud
                  para <strong>{registroExitoso.curso}</strong> ({registroExitoso.turno}).
                </p>
                <div className="ticket-code">Código: {registroExitoso.codigo}</div>
                <p>
                  Acércate a secretaría del CETPRO PJG con tu DNI para confirmar tu matrícula o
                  escríbenos por WhatsApp indicando tu código.
                </p>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => {
                    setRegistroExitoso(null);
                    setFormData((prev) => ({ ...prev, nombre: '', dni: '', telefono: '', correo: '' }));
                  }}
                >
                  Registrar otra solicitud
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <h3>Formulario de Pre-inscripción</h3>
                <p className="section-subtitle" style={{ marginBottom: '20px', fontSize: '0.94rem' }}>
                  {ENROLLMENT_STATUS.activas
                    ? 'Separa tu vacante ahora y nuestro equipo te contactará para finalizar tu matrícula.'
                    : 'Déjanos tus datos para avisarte en cuanto abramos la próxima convocatoria.'}
                </p>

                <div className="form-grid">
                  <div className="form-field form-field-full">
                    <label htmlFor="nombre">Apellidos y Nombres *</label>
                    <input
                      id="nombre"
                      name="nombre"
                      type="text"
                      placeholder="Ej. María Fernanda Quispe Torres"
                      value={formData.nombre}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="dni">DNI / Carné *</label>
                    <input
                      id="dni"
                      name="dni"
                      type="text"
                      placeholder="Ej. 74125896"
                      value={formData.dni}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="telefono">Celular / WhatsApp *</label>
                    <input
                      id="telefono"
                      name="telefono"
                      type="tel"
                      placeholder="Ej. 987 654 321"
                      value={formData.telefono}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-field form-field-full">
                    <label htmlFor="correo">Correo electrónico (opcional)</label>
                    <input
                      id="correo"
                      name="correo"
                      type="email"
                      placeholder="correo@ejemplo.com"
                      value={formData.correo}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-field form-field-full">
                    <label htmlFor="cursoId">Curso de interés</label>
                    <select
                      id="cursoId"
                      name="cursoId"
                      value={selectedCursoId}
                      onChange={handleChange}
                    >
                      {CURSOS.map((curso) => (
                        <option key={curso.id} value={curso.id}>
                          {curso.titulo}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-field form-field-full">
                    <label htmlFor="turno">Turno preferido</label>
                    <select
                      id="turno"
                      name="turno"
                      value={formData.turno}
                      onChange={handleChange}
                    >
                      {ENROLLMENT_STATUS.turnos.map((turno) => (
                        <option key={turno} value={turno}>
                          {turno}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {error && <p className="form-error">{error}</p>}

                <button type="submit" className="btn btn-primary form-submit">
                  {ENROLLMENT_STATUS.activas
                    ? 'Enviar Pre-inscripción'
                    : 'Notificarme próxima apertura'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
