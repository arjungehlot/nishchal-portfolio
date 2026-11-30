import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import Reveal from './Reveal'
import { experience } from '../data/experience'
export default function Experience() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 70%'] })
  const h = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])
  return (
    <section id="experience" className="section">
      <Reveal><p className="eyebrow">Experience</p></Reveal>
      <Reveal as="h2" className="h2">Where I’ve <span className="grad-text">worked</span></Reveal>
      <div ref={ref} className="relative mt-14 pl-8 md:pl-12">
        <div className="absolute left-0 top-0 h-full w-px bg-white/10"><motion.div style={{ height: h }} className="w-px bg-gradient-to-b from-accent to-violet" /></div>
        {experience.map((e) => (
          <motion.article key={e.company} initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.8 }} className="relative mb-14 last:mb-0">
            <span className="absolute -left-[37px] top-2 h-3 w-3 rounded-full bg-accent shadow-[0_0_20px_#5B8CFF] md:-left-[53px]" />
            <p className="text-sm text-accent">{e.period}</p>
            <h3 className="mt-1 font-display text-2xl md:text-3xl text-white">{e.company}</h3>
            <p className="text-slate-400">{e.role}{e.place && ` · ${e.place}`}</p>
            <ul className="mt-5 grid gap-2 text-slate-300 md:grid-cols-2">{e.points.map((p) => <li key={p} className="flex gap-3"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-violet" />{p}</li>)}</ul>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
