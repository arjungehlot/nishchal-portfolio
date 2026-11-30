import { motion } from 'framer-motion'
import Reveal from './Reveal'
import { tools, } from '../data/profile'
import { profile } from '../data/profile'
export default function Tools() {
  return (
    <section aria-labelledby="tools-h" className="section !py-16">
      <Reveal><p className="eyebrow text-center">Toolkit</p></Reveal>
      <Reveal as="h2" className="h2 text-center !text-4xl md:!text-5xl"><span id="tools-h">Software I create with</span></Reveal>
      <div className="relative mx-auto mt-14 hidden md:block h-[420px] max-w-3xl">
        <div className="absolute inset-0 m-auto h-[360px] w-[360px] rounded-full border border-dashed border-white/10" style={{ animation: 'spin-slow 60s linear infinite' }} />
        <div className="absolute inset-0 m-auto h-[220px] w-[220px] rounded-full border border-white/10" />
        <div className="absolute inset-0 m-auto grid h-28 w-28 place-items-center rounded-full bg-gradient-to-br from-accent to-violet font-display text-4xl font-bold text-white shadow-[0_0_60px_-5px_#5B8CFF]">N</div>
        {tools.map((t, i) => {
          const a = (i / tools.length) * Math.PI * 2 - Math.PI / 2
          return (
            <motion.div key={t.name} className="absolute left-1/2 top-1/2" style={{ x: Math.cos(a) * 250 - 80, y: Math.sin(a) * 160 - 40 }}
              animate={{ y: [Math.sin(a) * 160 - 40, Math.sin(a) * 160 - 52, Math.sin(a) * 160 - 40] }} transition={{ duration: 4 + i, repeat: Infinity, ease: 'easeInOut' }}>
              <ToolCard t={t} />
            </motion.div>
          )
        })}
      </div>
      <div className="mt-10 grid grid-cols-2 gap-4 md:hidden">{tools.map((t) => <ToolCard key={t.name} t={t} />)}</div>
    </section>
  )
}
function ToolCard({ t }) {
  return (
    <div className="flex w-40 items-center gap-3 rounded-2xl border border-white/10 bg-ink-900/80 p-3 backdrop-blur md:w-40 w-full">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border font-display font-bold" style={{ color: t.color, borderColor: t.color + '66', background: t.color + '14' }}>{t.abbr}</span>
      <span className="leading-tight"><span className="block text-sm font-medium text-white">{t.name}</span><span className="text-xs text-slate-400">{t.category}</span></span>
    </div>
  )
}
