import { ArrowRight } from 'lucide-react'
import Reveal from './Reveal'
import ProjectCard from './ProjectCard'
import Link from './Link'
import { LANDING_COUNT } from '../config/portfolioVideos'

// Landing page: only two sections (Shorts, Long Form), a few videos each + "View More".
export default function WorkPreview({ videos, onOpen }) {
  const shorts = videos.filter((v) => v.form === 'short')
  const longs = videos.filter((v) => v.form === 'long')
  return (
    <section id="work" className="section">
      <Reveal><p className="eyebrow">My Work</p></Reveal>
      <Reveal as="h2" className="h2">Selected Work</Reveal>
      <Reveal delay={0.1}><p className="mt-4 text-lg text-slate-400">A collection of edits, motion graphics and visual stories.</p></Reveal>

      <Block id="shorts" title="Short Form" sub="Reels, Shorts & ads" list={shorts} count={LANDING_COUNT.shorts} onOpen={onOpen} hash="#shorts"
        grid="grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4" />
      <Block id="long" title="Long Form" sub="YouTube videos, podcasts & documentary edits" list={longs} count={LANDING_COUNT.longs} onOpen={onOpen} hash="#long"
        grid="sm:grid-cols-2 lg:grid-cols-3 gap-5" />
    </section>
  )
}

function Block({ id, title, sub, list, count, onOpen, hash, grid }) {
  if (!list.length) return null
  const shown = list.slice(0, count)
  return (
    <div id={id} className="mt-16">
      <Reveal className="flex items-end justify-between gap-4">
        <div><h3 className="font-display text-3xl text-white md:text-4xl">{title}</h3><p className="mt-1 text-slate-400">{sub}</p></div>
        {list.length > count && <Link to={`/work${hash}`} data-cursor="view" className="hidden btn btn-ghost sm:inline-flex">View More <ArrowRight size={16} /></Link>}
      </Reveal>
      <div className={`mt-6 grid ${grid}`}>
        {shown.map((v) => <ProjectCard key={v.id} v={v} onOpen={(x) => onOpen(x, list)} />)}
      </div>
      {list.length > count && (
        <div className="mt-6 flex justify-center sm:hidden">
          <Link to={`/work${hash}`} className="btn btn-ghost">View More ({list.length - count}+) <ArrowRight size={16} /></Link>
        </div>
      )}
    </div>
  )
}
