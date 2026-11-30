import { useEffect, useRef, useState } from 'react'
import { useInView } from '../hooks/useInView'

// Muted looping autoplay preview, no text. YouTube shows its thumbnail only (its embed adds title text).
export default function MediaPreview({ v, className = '', paused = false }) {
  const [ref, inView] = useInView({ rootMargin: '150px' })
  const vid = useRef(null)
  const [failed, setFailed] = useState(false)
  const [tries, setTries] = useState(0)
  // Drive sometimes throttles; retry a couple of times before falling back to the thumbnail
  const onErr = () => (tries < 3 ? setTimeout(() => setTries((t) => t + 1), 1500 * (tries + 1)) : setFailed(true))
  const [thumb, setThumb] = useState(v.thumbnail)
  useEffect(() => {
    const el = vid.current
    if (!el) return
    if (paused) el.pause()
    else el.play().catch(() => {})
  }, [paused, inView])
  return (
    <div ref={ref} className={`absolute inset-0 overflow-hidden ${className}`}>
      {thumb && <img src={thumb} alt="" referrerPolicy="no-referrer" loading="lazy" onError={() => thumb.includes('maxresdefault') && setThumb(thumb.replace('maxresdefault', 'hqdefault'))} className="absolute inset-0 h-full w-full object-cover" />}
      {inView && !failed && v.type !== 'youtube' && (
        <video key={tries} ref={vid} referrerPolicy="no-referrer" src={v.src} poster={v.thumbnail} autoPlay muted loop playsInline preload="metadata" onError={onErr} className="absolute inset-0 h-full w-full object-cover" />
      )}
    </div>
  )
}
