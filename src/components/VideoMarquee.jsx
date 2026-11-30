import ProjectCard from './ProjectCard'

const offsets = [0, 24, -12, 32, -6, 18]

// One row per orientation — horizontal and vertical videos are never mixed in a row.
function Row({ items, vertical, onOpen }) {
  const cardCls = `shrink-0 !rounded-2xl shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)] transition duration-500 hover:z-10 hover:scale-105 hover:border-accent/50 hover:shadow-[0_0_50px_-10px_#5B8CFF] ${vertical ? 'w-40 sm:w-52' : 'w-64 sm:w-96'}`
  // A seamless loop needs one full set wider than the screen. With too few videos we show each
  // video ONCE (no repeats). Add more videos in portfolioVideos.js and it starts scrolling by itself.
  const needed = vertical ? 10 : 6
  if (items.length < needed) {
    return (
      <div className="flex flex-wrap items-start justify-center gap-5 px-5 py-4 pb-10">
        {items.map((v, i) => <ProjectCard key={v.id} v={v} animate={false} onOpen={onOpen} style={{ marginTop: offsets[i % offsets.length] }} className={cardCls} />)}
      </div>
    )
  }
  const list = [...items, ...items] // doubled → translateX(-50%) loops seamlessly
  const slow = typeof window !== 'undefined' && window.innerWidth < 640
  return (
    <div className="marquee relative overflow-hidden py-4">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink-950 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink-950 to-transparent" />
      <div className="marquee-track flex items-start gap-5 pr-5 pb-10" style={{ '--dur': `${items.length * (slow ? 9 : 6)}s` }}>
        {list.map((v, i) => <ProjectCard key={i} v={v} animate={false} onOpen={onOpen} style={{ marginTop: offsets[i % offsets.length] }} className={cardCls} />)}
      </div>
    </div>
  )
}

export default function VideoMarquee({ videos, onOpen }) {
  const v = videos.filter((x) => x.orientation === 'vertical')
  const h = videos.filter((x) => x.orientation === 'horizontal')
  if (!v.length && !h.length) return null
  return (
    <section aria-label="Video showreel" className="py-6">
      {v.length > 0 && <Row items={v} vertical onOpen={(x) => onOpen(x, v)} />}
      {h.length > 0 && <Row items={h} onOpen={(x) => onOpen(x, h)} />}
    </section>
  )
}
