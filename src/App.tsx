import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero/Hero'
import { ToolkitMarquee } from './components/ToolkitMarquee'
import { About } from './components/About'
import { Services } from './components/Services'
import { Projects } from './components/Projects'
import { WhyChoose } from './components/WhyChoose'
import { Process } from './components/Process'
import { Technologies } from './components/Technologies'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <>
      <a className="skipLink" href="#main">
        Skip to main content
      </a>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Hero />
        <ToolkitMarquee />
        <About />
        <Services />
        <Projects />
        <WhyChoose />
        <Process />
        <Technologies />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
