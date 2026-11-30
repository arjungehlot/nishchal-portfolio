import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
export default function Cursor() {
  const x = useMotionValue(-100), y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 500, damping: 40 }), sy = useSpring(y, { stiffness: 500, damping: 40 })
  const [mode, setMode] = useState('')
  const [enabled, setEnabled] = useState(false)
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    setEnabled(true)
    const move = (e) => {
      x.set(e.clientX); y.set(e.clientY)
      const t = e.target.closest?.('[data-cursor], a, button, input, select, textarea, summary')
      setMode(t ? t.getAttribute('data-cursor') || 'hover' : '')
    }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [])
  if (!enabled) return null
  const label = mode === 'play' ? 'PLAY' : mode === 'view' ? 'VIEW' : ''
  const size = label ? 72 : mode ? 44 : 14
  return (
    <motion.div aria-hidden className="cursor-el pointer-events-none fixed left-0 top-0 z-[100] flex items-center justify-center rounded-full bg-white mix-blend-difference text-[10px] font-semibold tracking-widest text-black"
      style={{ x: sx, y: sy, translateX: '-50%', translateY: '-50%' }} animate={{ width: size, height: size }} transition={{ type: 'spring', stiffness: 300, damping: 24 }}>
      {label}
    </motion.div>
  )
}
