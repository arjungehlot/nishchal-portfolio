import { lazy, Suspense, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Background from './components/Background'
import Cursor from './components/Cursor'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import VideoMarquee from './components/VideoMarquee'
import About from './components/About'
import Tools from './components/Tools'
import WorkPreview from './components/WorkPreview'
import WorkPage from './components/WorkPage'
import Social from './components/Social'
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
import { usePath } from './lib/router'
const ProjectModal = lazy(() => import('./components/ProjectModal'))

export default function App() {
  const path = usePath()
  const isWork = path.startsWith('/work')
  const videos = useOrientation(portfolioVideos)
  const [active, setActive] = useState(null)
  const [list, setList] = useState([])
  const open = (v, l = videos) => { setList(l); setActive(v) }
  return (
    <>
      <Background /><Cursor /><Navbar />
      <main>
        {isWork ? <WorkPage videos={videos} onOpen={open} /> : (
          <>
            <Hero />
            <VideoMarquee videos={videos.filter((v) => v.orientation === 'vertical')} onOpen={open} />
            <About />
            <Tools />
            <WorkPreview videos={videos} onOpen={open} />
            <Social />
            <Services />
            <Experience />
            <Process />
            <BeforeAfter />
            <Testimonials />
            <FAQ />
            <Contact />
          </>
        )}
      </main>
      <Footer />
      <Suspense fallback={null}>
        <AnimatePresence>{active && <ProjectModal key="m" video={active} list={list} onClose={() => setActive(null)} onChange={setActive} />}</AnimatePresence>
      </Suspense>
    </>
  )
}
