import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Mail, MapPin, Phone } from 'lucide-react'
import Reveal from './Reveal'
import { profile } from '../data/profile'

const types = ['Video Editing', 'Short Form', 'Long Form', 'Motion Graphics', 'Graphic Design', 'Social Media Content', 'Other']
const budgets = ['₹5,000 – ₹10,000', '₹10,000 – ₹25,000', '₹25,000 – ₹50,000', '₹50,000+', "Let's Discuss"]
// No keys in frontend. Optionally set VITE_FORM_ENDPOINT (e.g. a Formspree URL) in .env.
const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT

const field = 'w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5 text-white placeholder:text-slate-500 focus:border-accent min-h-[48px]'

export default function Contact() {
  const [done, setDone] = useState(false)
  const [busy, setBusy] = useState(false)
  async function submit(e) {
    e.preventDefault()
    const d = Object.fromEntries(new FormData(e.target))
    setBusy(true)
    try {
      if (ENDPOINT) {
        const r = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(d) })
        if (!r.ok) throw new Error()
      } else {
        const body = `Name: ${d.name}\nEmail: ${d.email}\nProject type: ${d.type}\nBudget: ${d.budget}\n\n${d.message}`
        window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent('Project request — ' + d.type)}&body=${encodeURIComponent(body)}`
      }
      setDone(true)
    } catch { alert('Something went wrong. Please email me directly.') }
    setBusy(false)
  }
  return (
    <section id="contact" className="section">
      <div className="relative overflow-hidden card p-8 md:p-16">
        <div className="absolute -top-32 left-1/2 h-72 w-[600px] -translate-x-1/2 rounded-full bg-accent/20 blur-[120px]" />
        <div className="relative text-center">
          <Reveal as="h2" className="h2 mx-auto max-w-4xl">Have footage? <br /><span className="grad-text">Let's turn it into something people remember.</span></Reveal>
          <Reveal delay={0.1}><p className="mx-auto mt-6 max-w-2xl text-lg text-slate-400">Whether you need a high-retention reel, cinematic edit, motion graphics or creative visual content, let's build something worth watching.</p></Reveal>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="#project-form" data-cursor="view" className="btn btn-primary">Start a Project</a>
            <a href={`mailto:${profile.email}`} data-cursor="view" className="btn btn-ghost">Email Me</a>
          </div>
          <ul className="mt-10 flex flex-wrap justify-center gap-x-10 gap-y-3 text-slate-300">
            <li className="flex items-center gap-2"><MapPin size={18} className="text-accent" />{profile.location}</li>
            <li><a className="flex items-center gap-2 hover:text-white" href={`tel:${profile.phone.replace(/\s/g, '')}`}><Phone size={18} className="text-accent" />{profile.phone}</a></li>
            <li><a className="flex items-center gap-2 hover:text-white" href={`mailto:${profile.email}`}><Mail size={18} className="text-accent" />{profile.email}</a></li>
          </ul>

          <div id="project-form" className="mx-auto mt-14 max-w-2xl text-left">
            <AnimatePresence mode="wait">
              {done ? (
                <motion.div key="ok" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="grid place-items-center rounded-3xl border border-accent/30 bg-accent/5 p-12 text-center" role="status">
                  <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.15 }} className="grid h-16 w-16 place-items-center rounded-full bg-accent text-ink-950"><Check size={32} /></motion.span>
                  <h3 className="mt-5 font-display text-2xl text-white">Request ready to send</h3>
                  <p className="mt-2 text-slate-400">Thanks! I'll get back to you soon.</p>
                </motion.div>
              ) : (
                <motion.form key="f" onSubmit={submit} exit={{ opacity: 0 }} className="grid gap-4 sm:grid-cols-2">
                  <label className="text-sm">Name<input required name="name" className={field + ' mt-2'} placeholder="Your name" /></label>
                  <label className="text-sm">Email<input required type="email" name="email" className={field + ' mt-2'} placeholder="you@email.com" /></label>
                  <label className="text-sm">Project Type<select name="type" className={field + ' mt-2'}>{types.map((t) => <option key={t} className="bg-ink-900">{t}</option>)}</select></label>
                  <label className="text-sm">Budget<select name="budget" className={field + ' mt-2'}>{budgets.map((t) => <option key={t} className="bg-ink-900">{t}</option>)}</select></label>
                  <label className="text-sm sm:col-span-2">Message<textarea required name="message" rows={5} className={field + ' mt-2'} placeholder="Tell me about your project" /></label>
                  <button disabled={busy} className="btn btn-primary sm:col-span-2" data-cursor="view">{busy ? 'Sending…' : 'Send Project Request'}</button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
