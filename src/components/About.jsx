import { motion, useInView, animate } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import Reveal from './Reveal'
import { profile } from '../data/profile'

function Stat({ value, label }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const num = /^\d+$/.test(value) ? parseInt(value, 10) : null
  const [n, setN] = useState(0)
  useEffect(() => { if (inView && num !== null && num < 1000) { const c = animate(0, num, { duration: 1.6, onUpdate: (v) => setN(Math.round(v)) }); return () => c.stop() } }, [inView])
  return (
    <div ref={ref} className="border-t border-white/10 pt-5">
      <div className="font-display text-4xl md:text-5xl font-semibold text-white">{num !== null && num < 1000 ? n : value}</div>
      <div className="mt-1 text-sm text-slate-400">{label}</div>
    </div>
  )
}

export default function About() {
  return (
    <section id="about" className="section">
      <Reveal><p className="eyebrow">Intro</p></Reveal>
      <Reveal as="h2" className="h2 max-w-4xl">I create visuals that make people <span className="grad-text">stop scrolling.</span></Reveal>
      <Reveal delay={0.1}><p className="mt-8 max-w-2xl text-lg text-slate-400">A creative video editor and graphic designer with a passion for transforming ideas into visually engaging content. I enjoy editing videos, creating visual content, designing graphics, and continuously learning new creative techniques.</p></Reveal>
      <div className="mt-14 grid grid-cols-2 gap-8 md:grid-cols-4">
        {profile.stats.map((s) => <Reveal key={s.label}><Stat {...s} /></Reveal>)}
      </div>

      <div className="relative mt-24 overflow-hidden card p-8 md:p-14">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-violet/20 blur-[100px]" />
        <div className="absolute -left-24 -bottom-24 h-72 w-72 rounded-full bg-accent/20 blur-[100px]" />
        <div className="relative">
          <Reveal as="h3" className="font-display text-4xl md:text-6xl font-semibold text-white">Hello, I’m <span className="grad-text">Nishchal.</span></Reveal>
          <Reveal delay={0.1}><p className="mt-3 text-lg text-accent">Graphic Designer & Video Editor</p></Reveal>
          <Reveal delay={0.2}><p className="mt-6 max-w-2xl text-slate-300 text-lg">A creative <span className="grad-text font-medium">video editor</span> and <span className="grad-text font-medium">graphic designer</span> passionate about transforming ideas into visually engaging content.</p></Reveal>
          <motion.ul className="mt-8 flex flex-wrap gap-3" initial="h" whileInView="s" viewport={{ once: true }} transition={{ staggerChildren: 0.08 }}>
            {profile.skills.map((s) => (
              <motion.li key={s} variants={{ h: { opacity: 0, y: 16 }, s: { opacity: 1, y: 0 } }} className="rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-sm text-slate-200">{s}</motion.li>
            ))}
          </motion.ul>
          <p className="mt-8 text-sm text-slate-500">Education: {profile.education.join(' · ')} &nbsp;|&nbsp; Languages: {profile.languages.join(', ')}</p>
        </div>
      </div>
    </section>
  )
}
