import { CETPRO_INFO } from '../data/cetproData';
import { ClockIcon, LogoIcon, MailIcon, MapPinIcon, PhoneIcon } from './Icons';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer id="contacto" className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand" style={{ marginBottom: '14px' }}>
              <LogoIcon size={32} />
              <div className="brand-text">
                <span className="brand-name" style={{ color: '#ffffff' }}>
                  {CETPRO_INFO.nombre}
                </span>
                <span className="brand-sub" style={{ color: '#94a3b8' }}>
                  {CETPRO_INFO.nombreCompleto}
                </span>
              </div>
            </div>
            <p>{CETPRO_INFO.lema}</p>
          </div>

          <div>
            <h4>Enlaces rápidos</h4>
            <ul className="footer-links">
              <li>
                <a href="#inicio">Inicio</a>
              </li>
              <li>
                <a href="#cursos">Cursos CETPRO</a>
              </li>
              <li>
                <a href="#actividades">Actividades</a>
              </li>
              <li>
                <a href="#inscripciones">Inscripciones Activas</a>
              </li>
            </ul>
          </div>

          <div>
            <h4>Contacto y Horarios</h4>
            <ul className="footer-contact">
              <li>
                <MapPinIcon size={16} />
                <span>{CETPRO_INFO.direccion}</span>
              </li>
              <li>
                <PhoneIcon size={16} />
                <span>
                  {CETPRO_INFO.telefono} / WhatsApp: {CETPRO_INFO.whatsapp}
                </span>
              </li>
              <li>
                <MailIcon size={16} />
                <span>{CETPRO_INFO.correo}</span>
              </li>
              <li>
                <ClockIcon size={16} />
                <span>{CETPRO_INFO.horarioAtencion}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {CURRENT_YEAR} {CETPRO_INFO.nombre}. Todos los derechos reservados.
          </span>
          <span>Portal Informativo de Cursos, Actividades e Inscripciones</span>
        </div>
      </div>
    </footer>
  );
}
