import * as Icons from 'lucide-react'
import { motion } from 'framer-motion'
import Reveal from './Reveal'
import { services } from '../data/services'
export default function Services() {
  return (
    <section id="services" className="section">
      <Reveal><p className="eyebrow">Services</p></Reveal>
      <Reveal as="h2" className="h2">What I Can <span className="grad-text">Create</span></Reveal>
      <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => {
          const Icon = Icons[s.icon] || Icons.Star
          return (
            <Reveal key={s.title} delay={i * 0.07}>
              <motion.div whileHover={{ y: -8 }} className="group relative h-full overflow-hidden card p-8 transition hover:border-accent/40">
                <span className="absolute right-6 top-5 font-display text-5xl text-white/[0.06] transition group-hover:text-accent/20">{String(i + 1).padStart(2, '0')}</span>
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent/10 text-accent"><Icon size={22} /></span>
                <h3 className="mt-8 font-display text-2xl text-white">{s.title}</h3>
                <p className="mt-3 text-slate-400">{s.text}</p>
              </motion.div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
