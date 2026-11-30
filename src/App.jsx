import { lazy, Suspense, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Background from './components/Background'
import Cursor from './components/Cursor'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import VideoMarquee from './components/VideoMarquee'
import About from './components/About'
import Tools from './components/Tools'
import Work from './components/Work'
import Services from './components/Services'
import Experience from './components/Experience'
import Process from './components/Process'
import BeforeAfter from './components/BeforeAfter'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { portfolioVideos } from './config/portfolioVideos'
import { useOrientation } from './hooks/useOrientation'
const ProjectModal = lazy(() => import('./components/ProjectModal'))

export default function App() {
  const videos = useOrientation(portfolioVideos)
  const [active, setActive] = useState(null)
  const [list, setList] = useState([])
  const open = (v, l = videos) => { setList(l); setActive(v) }
  return (
    <>
      <Background /><Cursor /><Navbar />
      <main>
        <Hero />
        <VideoMarquee videos={videos} onOpen={open} />
        <About />
        <Tools />
        <Work videos={videos} onOpen={open} />
        <Services />
        <Experience />
        <Process />
        <BeforeAfter />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <Suspense fallback={null}>
        <AnimatePresence>{active && <ProjectModal key="m" video={active} list={list} onClose={() => setActive(null)} onChange={setActive} />}</AnimatePresence>
      </Suspense>
    </>
  )
}
