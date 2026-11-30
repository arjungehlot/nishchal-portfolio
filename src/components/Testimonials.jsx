import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Star } from 'lucide-react'
import Reveal from './Reveal'
import { testimonials } from '../data/testimonials'
export default function Testimonials() {
  const [i, setI] = useState(0)
  useEffect(() => { const t = setInterval(() => setI((x) => (x + 1) % testimonials.length), 6000); return () => clearInterval(t) }, [])
  const t = testimonials[i]
  return (
    <section id="testimonials" className="section">
      <Reveal><p className="eyebrow text-center">Testimonials</p></Reveal>
      <Reveal as="h2" className="h2 text-center">Kind <span className="grad-text">words</span></Reveal>
      <div className="mx-auto mt-14 max-w-3xl">
        <AnimatePresence mode="wait">
          <motion.figure key={i} initial={{ opacity: 0, scale: 0.96, filter: 'blur(8px)' }} animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }} exit={{ opacity: 0, scale: 0.96 }} className="card p-8 text-center md:p-14">
            <div className="flex justify-center gap-1 text-accent" aria-label="5 out of 5 stars">{[...Array(5)].map((_, k) => <Star key={k} size={18} fill="currentColor" />)}</div>
            <blockquote className="mt-6 font-display text-2xl text-white md:text-3xl">“{t.quote}”</blockquote>
            <figcaption className="mt-6 text-slate-400"><span className="text-white">{t.name}</span> · {t.role} · {t.company}{t.placeholder && <span className="ml-2 rounded-full border border-white/10 px-2 py-0.5 text-[10px] uppercase">Sample</span>}</figcaption>
          </motion.figure>
        </AnimatePresence>
        <div className="mt-6 flex justify-center gap-2">{testimonials.map((_, k) => <button key={k} onClick={() => setI(k)} aria-label={`Testimonial ${k + 1}`} className={`h-2 rounded-full transition-all ${k === i ? 'w-8 bg-accent' : 'w-2 bg-white/20'}`} />)}</div>
      </div>
    </section>
  )
}
