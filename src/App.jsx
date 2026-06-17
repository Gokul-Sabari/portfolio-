import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import ImpactStrip from './components/ImpactStrip.jsx'
import Experience from './components/Experience.jsx'
import Projects from './components/Projects.jsx'
import Stack from './components/Stack.jsx'
import Contact from './components/Contact.jsx'

function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <ImpactStrip />
        <Experience />
        <Projects />
        <Stack />
        <Contact />
      </main>
    </>
  )
}

export default App
