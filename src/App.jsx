import { useState } from 'react';
import './App.css';
import { Actividades } from './components/Actividades';
import { Cursos } from './components/Cursos';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Inscripciones } from './components/Inscripciones';
import { Navbar } from './components/Navbar';
import { CURSOS } from './data/cetproData';

export function App() {
  const [selectedCursoId, setSelectedCursoId] = useState(CURSOS[0].id);

  return (
    <div className="app-shell">
      <Navbar />
      <main>
        <Hero />
        <Cursos onSelectCurso={setSelectedCursoId} />
        <Actividades />
        <Inscripciones
          selectedCursoId={selectedCursoId}
          onSelectCurso={setSelectedCursoId}
        />
      </main>
      <Footer />
    </div>
  );
}

export default App;
