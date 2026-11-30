import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import Reveal from './Reveal'
import { faq } from '../data/faq'
export default function FAQ() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="section">
      <Reveal><p className="eyebrow text-center">FAQ</p></Reveal>
      <Reveal as="h2" className="h2 text-center">Questions, <span className="grad-text">answered</span></Reveal>
      <div className="mx-auto mt-12 max-w-3xl divide-y divide-white/10 border-y border-white/10">
        {faq.map(([q, a], i) => (
          <div key={q}>
            <button aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between gap-4 py-6 text-left font-display text-lg text-white md:text-xl">
              {q}<motion.span animate={{ rotate: open === i ? 45 : 0 }} className="shrink-0 text-accent"><Plus /></motion.span>
            </button>
            <AnimatePresence initial={false}>
              {open === i && <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden pb-6 pr-10 text-slate-400">{a}</motion.p>}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  )
}
