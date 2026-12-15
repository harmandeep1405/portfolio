import { profile } from './data.js'
import Hero from './components/Hero.jsx'
import Projects from './components/Projects.jsx'
import Skills from './components/Skills.jsx'
import Contact from './components/Contact.jsx'

export default function App() {
  return (
    <div className="wrap">
      <header className="top">
        <a className="mark" href="#top">{profile.name}</a>
        <nav aria-label="Main">
          <a href="#work">Work</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>
      <main id="top">
        <Hero />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <footer>© 2026 {profile.name}</footer>
    </div>
  )
}
