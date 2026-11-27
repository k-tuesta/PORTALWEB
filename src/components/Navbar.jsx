import { useState } from 'react';
import { CETPRO_INFO, ENROLLMENT_STATUS } from '../data/cetproData';
import { CloseIcon, LogoIcon, MenuIcon } from './Icons';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { href: '#inicio', label: 'Inicio' },
    { href: '#cursos', label: 'Cursos CETPRO' },
    { href: '#actividades', label: 'Actividades' },
    { href: '#inscripciones', label: 'Inscripciones' },
    { href: '#contacto', label: 'Contacto' },
  ];

  const handleLinkClick = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#inicio" className="brand" onClick={handleLinkClick}>
          <LogoIcon size={34} />
          <div className="brand-text">
            <span className="brand-name">{CETPRO_INFO.nombre}</span>
            <span className="brand-sub">Educación Técnico-Productiva</span>
          </div>
        </a>

        <nav className="nav-links" aria-label="Navegación principal">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a
            href="#inscripciones"
            className={`status-pill ${ENROLLMENT_STATUS.activas ? 'status-pill-active' : 'status-pill-closed'}`}
          >
            <span className="pulse-dot" />
            {ENROLLMENT_STATUS.activas ? 'Inscripciones Activas' : 'Próxima Convocatoria'}
          </a>

          <button
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mobile-menu">
          <div className="container mobile-menu-inner">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="mobile-nav-link"
                onClick={handleLinkClick}
              >
                {link.label}
              </a>
            ))}
            <a href="#inscripciones" className="btn btn-primary" onClick={handleLinkClick}>
              {ENROLLMENT_STATUS.activas ? 'Inscribirme ahora' : 'Solicitar información'}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

