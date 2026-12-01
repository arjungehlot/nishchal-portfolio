import { motion } from 'framer-motion'
import { ArrowUpRight, Instagram } from 'lucide-react'
import Reveal from './Reveal'
import { socialAccounts, socialGroups } from '../data/social'

// Social media management showcase. Add accounts in src/data/social.js
export default function Social() {
  if (!socialAccounts.length) return null
  return (
    <section id="social" className="section">
      <Reveal><p className="eyebrow">Social Media</p></Reveal>
      <Reveal as="h2" className="h2">Pages I <span className="grad-text">manage</span></Reveal>
      <Reveal delay={0.1}><p className="mt-4 max-w-2xl text-lg text-slate-400">Beyond editing, I run social media pages: planning content and publishing the posts that keep a page growing.</p></Reveal>
      {socialGroups.map((g, gi) => {
        const list = socialAccounts.filter((a) => a.group === g.id)
        if (!list.length) return null
        return (
          <div key={g.id} id={`social-${g.id}`} className="mt-16">
            <Reveal className="flex items-center gap-4">
              <span className="font-display text-sm text-accent">{String(gi + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="font-display text-2xl text-white md:text-3xl">{g.title}</h3>
                <p className="text-sm text-slate-400">{g.sub}</p>
              </div>
              <span className="h-px flex-1 bg-gradient-to-r from-white/15 to-transparent" />
              <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-400">{list.length} {list.length === 1 ? 'page' : 'pages'}</span>
            </Reveal>
            <div className="mt-6 space-y-8">{list.map((a) => <Account key={a.handle} a={a} flip={socialAccounts.indexOf(a) % 2 === 1} />)}</div>
          </div>
        )
      })}
    </section>
  )
}

function Account({ a, flip }) {
  return (
    <Reveal>
      <div className="relative overflow-hidden card p-6 md:p-12">
        <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-accent/15 blur-[110px]" />
        <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-violet/20 blur-[110px]" />
        <div className="relative grid items-center gap-12 lg:grid-cols-2">
          {/* Info */}
          <div className={flip ? 'lg:order-2' : ''}>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-slate-300">
              <Instagram size={14} className="text-accent" /> {a.platform}{a.tag && <span className="text-slate-500">·</span>}{a.tag && <span className="text-white">{a.tag}</span>}
            </span>
            <div className="mt-6 flex items-center gap-4">
              <img src={a.avatar} alt={`${a.handle} profile`} className="h-16 w-16 rounded-full border border-white/15 object-cover" />
              <div>
                <h3 className="font-display text-3xl text-white md:text-4xl">@{a.handle}</h3>
                {a.name && <p className="text-slate-300">{a.name}</p>}
                <p className="text-sm text-accent">{a.role}</p>
              </div>
            </div>
            <ul className="mt-8 space-y-3 text-slate-300">
              {a.points.map((p) => (
                <li key={p} className="flex gap-3"><span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-accent to-violet" />{p}</li>
              ))}
            </ul>
            <div className="mt-8 grid max-w-md grid-cols-3 gap-4 border-t border-white/10 pt-6">
              {a.stats.map((s) => (
                <div key={s.label}><div className="font-display text-2xl text-white md:text-3xl">{s.value}</div><div className="text-xs text-slate-400">{s.label}</div></div>
              ))}
            </div>
            {a.statsAsOf && <p className="mt-2 text-xs text-slate-500">Profile numbers as of {a.statsAsOf}</p>}
            <a href={a.url} target="_blank" rel="noreferrer" data-cursor="view" className="btn btn-primary mt-8">
              Visit @{a.handle} <ArrowUpRight size={18} />
            </a>
          </div>

          {/* Phone mock */}
          <motion.div whileHover={{ rotate: 0, y: -6 }} initial={{ rotate: 2 }} className="mx-auto w-full max-w-sm">
            <div className="rounded-[2.5rem] border border-white/15 bg-ink-950/80 p-3 shadow-[0_40px_80px_-30px_rgba(91,140,255,0.45)] backdrop-blur">
              <div className="overflow-hidden rounded-[2rem] bg-black">
                <div className="flex items-center gap-4 p-4">
                  <img src={a.avatar} alt="" className="h-14 w-14 rounded-full object-cover" />
                  <div className="grid flex-1 grid-cols-3 text-center">
                    {a.stats.map((s) => (<div key={s.label}><div className="text-sm font-semibold text-white">{s.value}</div><div className="text-[10px] text-slate-400">{s.label}</div></div>))}
                  </div>
                </div>
                <p className="px-4 pb-3 text-xs text-slate-300"><span className="font-semibold text-white">{a.handle}</span><br />{a.category}</p>
                <div className="grid grid-cols-3 gap-px bg-white/10">
                  {a.posts.map((src, i) => (
                    <a key={src} href={a.url} target="_blank" rel="noreferrer" aria-label={`Open ${a.handle} on ${a.platform}`} className="group relative aspect-[3/4] overflow-hidden bg-ink-800">
                      <img src={src} alt={`${a.handle} post ${i + 1}`} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </Reveal>
  )
}
