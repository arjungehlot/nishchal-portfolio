import { ArrowLeft } from 'lucide-react'
import ProjectCard from './ProjectCard'
import Link from './Link'

// /work — every video. Shorts (vertical) and long videos (horizontal) in separate sections.
export default function WorkPage({ videos, onOpen }) {
  const shorts = videos.filter((v) => v.form === 'short')
  const longs = videos.filter((v) => v.form === 'long')
  return (
    <section className="mx-auto max-w-7xl px-5 pb-24 pt-36 sm:px-8 md:pt-44">
      <Link to="/#work" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white"><ArrowLeft size={16} /> Back to home</Link>
      <p className="eyebrow mt-8">All Work</p>
      <h1 className="h2">Every edit, <span className="grad-text">in one place</span></h1>

      {shorts.length > 0 && (
        <div id="shorts" className="mt-16">
          <h2 className="font-display text-3xl text-white md:text-4xl">Short Form <span className="text-lg text-slate-500">· {shorts.length}</span></h2>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {shorts.map((v) => <ProjectCard key={v.id} v={v} onOpen={(x) => onOpen(x, shorts)} />)}
          </div>
        </div>
      )}
      {longs.length > 0 && (
        <div id="long" className="mt-20">
          <h2 className="font-display text-3xl text-white md:text-4xl">Long Form <span className="text-lg text-slate-500">· {longs.length}</span></h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {longs.map((v) => <ProjectCard key={v.id} v={v} onOpen={(x) => onOpen(x, longs)} />)}
          </div>
        </div>
      )}
    </section>
  )
}
