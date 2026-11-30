export default function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-gradient-to-b from-ink-950 via-ink-900 to-ink-800">
      <div className="absolute -top-40 left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-accent/15 blur-[140px]" />
      <div className="absolute top-1/3 -right-40 h-[500px] w-[500px] rounded-full bg-violet/10 blur-[140px]" />
      <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: 'linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)', backgroundSize: '64px 64px', maskImage: 'radial-gradient(ellipse at center, black 20%, transparent 75%)', WebkitMaskImage: 'radial-gradient(ellipse at center, black 20%, transparent 75%)' }} />
      <div className="beam absolute top-0 h-[140%] w-24 bg-gradient-to-b from-transparent via-accent/20 to-transparent blur-2xl" />
      <div className="beam absolute top-0 h-[140%] w-16 bg-gradient-to-b from-transparent via-violet/20 to-transparent blur-2xl" style={{ animationDelay: '-7s' }} />
      <div className="noise absolute inset-0 opacity-[0.04] mix-blend-overlay" />
    </div>
  )
}
