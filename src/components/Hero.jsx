import { motion } from 'framer-motion'
import { ArrowDownRight } from 'lucide-react'
const line = { hidden: { y: '110%' }, show: (i) => ({ y: 0, transition: { duration: 0.9, delay: 0.3 + i * 0.15, ease: [0.22, 1, 0.36, 1] } }) }
export default function Hero() {
  return (
    <section id="top" className="relative mx-auto max-w-7xl px-5 sm:px-8 pt-36 md:pt-44 text-center">
      <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2, duration: 0.7 }}
        className="mx-auto mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-slate-300 backdrop-blur">
        <span className="text-accent">✦</span> Available for new projects
      </motion.p>
      <h1 className="font-display text-[2.6rem] leading-[1.02] sm:text-7xl md:text-8xl font-semibold tracking-tight text-white">
        <span className="block overflow-hidden pb-2"><motion.span custom={0} variants={line} initial="hidden" animate="show" className="block">I Turn Raw Footage Into</motion.span></span>
        <span className="block overflow-hidden pb-2"><motion.span custom={1} variants={line} initial="hidden" animate="show" className="block grad-text">Visual Stories</motion.span></span>
        <span className="block overflow-hidden pb-3"><motion.span custom={2} variants={line} initial="hidden" animate="show" className="block">That People Remember.</motion.span></span>
      </h1>
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.8 }}>
        <p className="mt-6 text-sm sm:text-base tracking-[0.2em] text-accent/90 uppercase">Video Editor • Motion Designer • Graphic Designer</p>
        <p className="mx-auto mt-5 max-w-2xl text-slate-400 text-base sm:text-lg">From high-retention reels and promotional videos to motion graphics and cinematic edits, I turn raw footage into engaging visual content.</p>
        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a href="#work" data-cursor="view" className="btn btn-primary">View My Work <ArrowDownRight size={18} /></a>
          <a href="#contact" data-cursor="view" className="btn btn-ghost">Let's Work Together</a>
        </div>
      </motion.div>
    </section>
  )
}
