import { useState } from 'react'
import { motion } from 'framer-motion'
import { Pause, Play } from 'lucide-react'
import MediaPreview from './MediaPreview'

// No text on the video — only a centre play icon (opens player) and a pause/resume button.
export default function ProjectCard({ v, onOpen, className = '', style, animate = true }) {
  const [paused, setPaused] = useState(false)
  const canToggle = v.type !== 'youtube'
  const ratio = v.orientation === 'vertical' ? 'aspect-[9/16]' : 'aspect-video'
  const Wrap = animate ? motion.div : 'div'
  const anim = animate ? { layout: true, initial: { opacity: 0, scale: 0.92 }, animate: { opacity: 1, scale: 1 }, exit: { opacity: 0, scale: 0.92 }, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] }, whileHover: { y: -8 } } : {}
  return (
    <Wrap {...anim} style={style} className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-ink-800 ${ratio} ${className}`}>
      <MediaPreview v={v} paused={paused} className="transition duration-700 group-hover:scale-105 group-hover:brightness-110" />
      <button onClick={() => onOpen(v)} data-cursor="play" aria-label={`Open video ${v.id} in player`} className="absolute inset-0 grid place-items-center">
        <span className="grid h-14 w-14 scale-75 place-items-center rounded-full bg-white/90 text-ink-950 opacity-0 transition duration-300 group-hover:scale-100 group-hover:opacity-100"><Play size={22} fill="currentColor" /></span>
      </button>
      {canToggle && (
        <button onClick={(e) => { e.stopPropagation(); setPaused((p) => !p) }} aria-label={paused ? 'Resume video' : 'Pause video'}
          className="absolute bottom-3 left-3 z-10 grid h-10 w-10 place-items-center rounded-full bg-black/60 text-white opacity-0 backdrop-blur transition group-hover:opacity-100 focus-visible:opacity-100">
          {paused ? <Play size={16} fill="currentColor" /> : <Pause size={16} fill="currentColor" />}
        </button>
      )}
    </Wrap>
  )
}
