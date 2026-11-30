import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
export default function ProjectModal({ video, list, onClose, onChange }) {
  const idx = list.findIndex((v) => v.id === video.id)
  const go = (d) => onChange(list[(idx + d + list.length) % list.length])
  useEffect(() => {
    const k = (e) => { if (e.key === 'Escape') onClose(); if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1) }
    document.addEventListener('keydown', k); document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', k); document.body.style.overflow = '' }
  }, [idx])
  const iframe = video.type === 'youtube'
  return (
    <motion.div role="dialog" aria-modal="true" aria-label={video.title} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-[90] flex flex-col bg-ink-950/95 backdrop-blur-xl" onClick={onClose}>
      <div className="flex items-center justify-between p-4 sm:p-6" onClick={(e) => e.stopPropagation()}>
        <span />
        <button onClick={onClose} aria-label="Close" className="grid h-12 w-12 place-items-center rounded-full border border-white/15 hover:bg-white/10"><X /></button>
      </div>
      <div className="relative flex flex-1 items-center justify-center px-4 pb-6 sm:px-16" onClick={(e) => e.stopPropagation()}>
        <button onClick={() => go(-1)} aria-label="Previous project" className="absolute left-2 z-10 grid h-12 w-12 place-items-center rounded-full border border-white/15 bg-ink-950/70 hover:bg-white/10 sm:left-4"><ChevronLeft /></button>
        <motion.div key={video.id} initial={{ scale: 0.94, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="h-full max-h-[78vh] w-full max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-black shadow-[0_0_80px_-20px_#5B8CFF]">
          {iframe ? <iframe src={video.embed} title={video.title} allow="autoplay; fullscreen" allowFullScreen className="h-full w-full" />
            : <video key={video.id} src={video.src} poster={video.thumbnail} controls autoPlay playsInline className="h-full w-full object-contain" />}
        </motion.div>
        <button onClick={() => go(1)} aria-label="Next project" className="absolute right-2 z-10 grid h-12 w-12 place-items-center rounded-full border border-white/15 bg-ink-950/70 hover:bg-white/10 sm:right-4"><ChevronRight /></button>
      </div>
    </motion.div>
  )
}
