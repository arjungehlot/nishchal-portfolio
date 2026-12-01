import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { profile } from '../data/profile'
import Link from './Link'
const links = [['My Work', '/#work'], ['Social Media', '/#social'], ['Services', '/#services'], ['About', '/#about'], ['Experience', '/#experience'], ['Testimonials', '/#testimonials'], ['FAQ', '/#faq']]
export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <motion.header initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-4 z-50 flex justify-center px-3">
      <nav aria-label="Main" className="w-full max-w-6xl rounded-[2rem] border border-white/10 bg-ink-950/60 backdrop-blur-xl shadow-2xl shadow-black/40">
        <div className="flex items-center justify-between gap-4 px-3 py-2.5 pr-3">
          <Link to="/#top" className="flex items-center gap-3">
            {profile.photo ? <img src={profile.photo} alt="Nishchal" className="h-10 w-10 rounded-full object-cover" /> :
              <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-accent to-violet font-display font-bold text-white">N</span>}
            <span className="leading-tight"><span className="block text-sm font-semibold text-white">Nishchal</span><span className="hidden sm:block text-[11px] text-slate-400">Graphic Designer & Video Editor</span></span>
          </Link>
          <ul className="hidden xl:flex items-center gap-1">
            {links.map(([l, h]) => <li key={h}><Link to={h} className="rounded-full px-3 py-2 text-sm text-slate-300 transition hover:bg-white/10 hover:text-white">{l}</Link></li>)}
          </ul>
          <div className="flex items-center gap-2">
            <Link to="/#contact" data-cursor="view" className="btn btn-primary !min-h-[40px] !py-2 !px-5">Hire Me</Link>
            <button className="xl:hidden grid h-11 w-11 place-items-center rounded-full border border-white/10" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
        <AnimatePresence>
          {open && (
            <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="xl:hidden overflow-hidden px-3 pb-3">
              {links.map(([l, h], i) => (
                <motion.li key={h} initial={{ x: -16, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: i * 0.05 }}>
                  <Link to={h} onClick={() => setOpen(false)} className="block rounded-2xl px-4 py-3.5 text-slate-200 hover:bg-white/10">{l}</Link>
                </motion.li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  )
}
