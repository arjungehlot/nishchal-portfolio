import { useMemo, useState } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { Play } from 'lucide-react'
import Reveal from './Reveal'
import ProjectCard from './ProjectCard'
import MediaPreview from './MediaPreview'
import { categories, featured } from '../config/portfolioVideos'

// Horizontal videos in their own grid, vertical videos in their own grid — never mixed.
function OrientedGrid({ list, onOpen }) {
  const h = list.filter((v) => v.orientation === 'horizontal')
  const vv = list.filter((v) => v.orientation === 'vertical')
  const open = (x) => onOpen(x, list)
  return (
    <LayoutGroup>
      {h.length > 0 && (
        <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">{h.map((v) => <ProjectCard key={v.id} v={v} onOpen={open} />)}</AnimatePresence>
        </motion.div>
      )}
      {vv.length > 0 && (
        <motion.div layout className={`grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-5 ${h.length ? 'mt-10' : ''}`}>
          <AnimatePresence mode="popLayout">{vv.map((v) => <ProjectCard key={v.id} v={v} onOpen={open} />)}</AnimatePresence>
        </motion.div>
      )}
    </LayoutGroup>
  )
}

export default function Work({ videos, onOpen }) {
  const [cat, setCat] = useState('All')
  const [form, setForm] = useState('short')
  const filtered = useMemo(() => videos.filter((v) => cat === 'All' || v.category === cat), [cat, videos])
  const byForm = useMemo(() => videos.filter((v) => v.form === form), [form, videos])
  const f = videos[featured.index]
  return (
    <section id="work" className="section">
      <Reveal><p className="eyebrow">My Work</p></Reveal>
      <Reveal as="h2" className="h2">Selected Work</Reveal>
      <Reveal delay={0.1}><p className="mt-4 text-lg text-slate-400">A collection of edits, motion graphics and visual stories.</p></Reveal>

      {f && (
        <Reveal className="mt-14">
          <div className="grid items-center gap-8 overflow-hidden card p-4 md:grid-cols-5 md:p-6">
            <div className={`relative overflow-hidden rounded-2xl md:col-span-3 ${f.orientation === 'vertical' ? 'mx-auto aspect-[9/16] max-h-[560px]' : 'aspect-video'}`}>
              <MediaPreview v={f} />
              <button onClick={() => onOpen(f, videos)} data-cursor="play" aria-label="Play featured project" className="group absolute inset-0 grid place-items-center">
                <span className="grid h-16 w-16 place-items-center rounded-full bg-white/90 text-ink-950 transition group-hover:scale-110"><Play fill="currentColor" /></span>
              </button>
            </div>
            <div className="md:col-span-2 md:p-4">
              <p className="eyebrow">{featured.label}</p>
              <h3 className="font-display text-3xl text-white">{featured.kind}</h3>
              <p className="mt-4 text-slate-400">{featured.description}</p>
              <button onClick={() => onOpen(f, videos)} data-cursor="view" className="btn btn-primary mt-7">Watch Project</button>
            </div>
          </div>
        </Reveal>
      )}

      <div role="tablist" aria-label="Filter projects" className="mt-16 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)}
            className={`rounded-full border px-5 py-2.5 text-sm transition ${cat === c ? 'border-accent bg-accent text-ink-950' : 'border-white/10 text-slate-300 hover:bg-white/10'}`}>{c}</button>
        ))}
      </div>
      <div className="mt-8"><OrientedGrid list={filtered} onOpen={onOpen} /></div>
      {filtered.length === 0 && <p className="mt-10 text-slate-500">No projects in this category yet.</p>}

      <div className="mt-24 flex flex-col items-center">
        <div role="tablist" className="relative inline-flex rounded-full border border-white/10 bg-white/5 p-1.5">
          {[['short', 'Short Form'], ['long', 'Long Form']].map(([k, l]) => (
            <button key={k} role="tab" aria-selected={form === k} onClick={() => setForm(k)} className="relative z-10 min-h-[44px] rounded-full px-8 text-sm font-medium">
              {form === k && <motion.span layoutId="pill" className="absolute inset-0 -z-10 rounded-full bg-accent" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
              <span className={form === k ? 'text-ink-950' : 'text-slate-300'}>{l}</span>
            </button>
          ))}
        </div>
        <p className="mt-4 text-sm text-slate-500">{form === 'short' ? 'Reels, Instagram videos, ads' : 'Documentary edits, podcasts, YouTube videos'}</p>
        <div className="mt-8 w-full"><OrientedGrid list={byForm.slice(0, 12)} onOpen={onOpen} /></div>
        {byForm.length === 0 && <p className="mt-8 text-slate-500">No {form}-form projects yet.</p>}
      </div>
    </section>
  )
}
