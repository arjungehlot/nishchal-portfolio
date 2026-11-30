import { useRef, useState } from 'react'
import Reveal from './Reveal'
import { beforeAfter } from '../config/portfolioVideos'
export default function BeforeAfter() {
  const [pos, setPos] = useState(50)
  const box = useRef(null)
  if (!beforeAfter.raw || !beforeAfter.final) return null // hidden until configured
  const move = (clientX) => { const r = box.current.getBoundingClientRect(); setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100))) }
  return (
    <section className="section">
      <Reveal><p className="eyebrow">Before / After</p></Reveal>
      <Reveal as="h2" className="h2">Raw footage vs <span className="grad-text">final edit</span></Reveal>
      <div ref={box} className="relative mt-12 aspect-video touch-none select-none overflow-hidden rounded-3xl border border-white/10"
        onPointerMove={(e) => e.buttons === 1 && move(e.clientX)} onPointerDown={(e) => move(e.clientX)}>
        <video src={beforeAfter.final} autoPlay muted loop playsInline className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <video src={beforeAfter.raw} autoPlay muted loop playsInline className="h-full w-full object-cover grayscale" />
        </div>
        <span className="absolute left-4 top-4 rounded-full bg-black/60 px-3 py-1 text-xs">RAW FOOTAGE</span>
        <span className="absolute right-4 top-4 rounded-full bg-accent px-3 py-1 text-xs text-ink-950">FINAL EDIT</span>
        <div className="absolute inset-y-0 w-0.5 bg-white" style={{ left: `${pos}%` }}>
          <span className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 grid h-10 w-10 place-items-center rounded-full bg-white text-ink-950">⇆</span>
        </div>
        <input type="range" min="0" max="100" value={pos} onChange={(e) => setPos(+e.target.value)} aria-label="Compare raw footage and final edit" className="sr-only" />
      </div>
    </section>
  )
}
