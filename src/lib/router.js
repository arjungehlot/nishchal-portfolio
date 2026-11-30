import { useSyncExternalStore } from 'react'
// Tiny dependency-free router (no react-router needed).
const listeners = new Set()
const emit = () => listeners.forEach((f) => f())
const subscribe = (fn) => { listeners.add(fn); return () => listeners.delete(fn) }
if (typeof window !== 'undefined') window.addEventListener('popstate', emit)

export function navigate(to) {
  const url = new URL(to, window.location.origin)
  const same = url.pathname === window.location.pathname
  if (!same) window.history.pushState({}, '', url.pathname + url.hash)
  else if (url.hash) window.history.replaceState({}, '', url.pathname + url.hash)
  emit()
  setTimeout(() => {
    if (url.hash) document.querySelector(url.hash)?.scrollIntoView({ behavior: 'smooth' })
    else if (!same) window.scrollTo(0, 0)
  }, 80)
}
export const usePath = () => useSyncExternalStore(subscribe, () => window.location.pathname, () => '/')
