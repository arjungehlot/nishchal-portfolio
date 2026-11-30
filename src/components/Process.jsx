import { motion } from 'framer-motion'
import Reveal from './Reveal'
import { process } from '../data/services'
export default function Process() {
  return (
    <section className="section" aria-labelledby="process-h">
      <Reveal><p className="eyebrow">Creative Process</p></Reveal>
      <Reveal as="h2" className="h2"><span id="process-h">From brief to <span className="grad-text">delivery</span></span></Reveal>
      <div className="relative mt-16 grid gap-10 md:grid-cols-4 md:gap-6">
        <div className="absolute left-5 top-0 h-full w-px bg-white/10 md:left-0 md:top-5 md:h-px md:w-full" />
        <motion.div className="absolute left-5 top-0 w-px origin-top bg-gradient-to-b from-accent to-violet md:left-0 md:top-5 md:h-px md:w-full md:origin-left md:bg-gradient-to-r" style={{ height: undefined }}
          initial={{ scaleY: 0, scaleX: 0 }} whileInView={{ scaleY: 1, scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.6 }} />
        {process.map((p, i) => (
          <Reveal key={p.n} delay={i * 0.15}>
            <div className="relative pl-14 md:pl-0 md:pt-14">
              <span className="absolute left-0 top-0 grid h-10 w-10 place-items-center rounded-full border border-accent/50 bg-ink-950 font-display text-sm text-accent">{p.n}</span>
              <h3 className="font-display text-2xl text-white">{p.title}</h3>
              <p className="mt-2 text-slate-400">{p.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
