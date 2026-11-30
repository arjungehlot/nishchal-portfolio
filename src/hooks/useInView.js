import { useEffect, useRef, useState } from 'react'
export function useInView(options = { rootMargin: '200px' }) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), options)
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return [ref, inView]
}
