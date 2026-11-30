import { profile } from '../data/profile'
import Link from './Link'
const links = [['Work', '/work'], ['Services', '/#services'], ['About', '/#about'], ['Experience', '/#experience'], ['Contact', '/#contact']]
const names = { instagram: 'Instagram', linkedin: 'LinkedIn', youtube: 'YouTube', behance: 'Behance' }
export default function Footer() {
  const socials = Object.entries(profile.socials).filter(([, u]) => u)
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-end md:justify-between">
        <div><p className="font-display text-3xl font-semibold tracking-[0.2em] text-white">NISHCHAL</p><p className="mt-1 text-sm text-slate-400">Graphic Designer & Video Editor</p></div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-300">{links.map(([l, h]) => <Link key={h} to={h} className="hover:text-white">{l}</Link>)}</nav>
        {socials.length > 0 && <div className="flex gap-5 text-sm text-slate-300">{socials.map(([k, u]) => <a key={k} href={u} target="_blank" rel="noreferrer" className="hover:text-white">{names[k]}</a>)}</div>}
      </div>
      <p className="pb-8 text-center text-xs text-slate-500">© 2026 Nishchal. All rights reserved.</p>
    </footer>
  )
}
