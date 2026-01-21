import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Education from './components/Education';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Achievements from './components/Achievements';
import Contact from './components/Contact';

function App() {
  return (
    <div className="bg-black min-h-screen text-white">
      <Hero />
      <About />
      <Skills />
      <Education />
      <Projects />
      <Certifications />
      <Achievements />
      <Contact />
    </div>
  );
}

export default App;
