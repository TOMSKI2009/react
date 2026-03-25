import{useState} from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App(){
    const [activeSection, setActiveSection] = useState('home')

    const scrollToSection = (id) => {
        const element = document.getElementById(id)
        if(element) {
            element.scrollIntoView({ behavior: 'smooth' })
            setActiveSection(id)
        }
    }

    return(
        <>
        <navbar activeSection={activeSection} onNavClick={scrollToSection} onSectionChange ={setActiveSection} />
        <main>
            <hero onCtaClick={() => scrollToSection('contact')} />
            <About />
            <Skills />
            <Projects />
            <Contact />
        </main>
        <footer />
        </>
    )
}

export default App