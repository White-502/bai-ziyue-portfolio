import { useState } from 'react'
import About from './components/About'
import Contact from './components/Contact'
import GrainMass from './components/GrainMass'
import Header from './components/Header'
import Hero from './components/Hero'
import ImageLightbox from './components/ImageLightbox'
import Projects from './components/Projects'
import Strengths from './components/Strengths'
import { useScrollReveal } from './hooks'

export default function App() {
  const [lightboxIndex, setLightboxIndex] = useState(null)
  useScrollReveal()

  return (
    <>
      <GrainMass />
      <div className="site-grain" aria-hidden="true" />
      <Header />
      <main>
        <Hero />
        <About />
        <Projects onOpenStill={setLightboxIndex} />
        <Strengths />
        <Contact />
      </main>
      <ImageLightbox
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChange={setLightboxIndex}
      />
    </>
  )
}
