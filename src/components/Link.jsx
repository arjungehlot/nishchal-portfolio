import { navigate } from '../lib/router'
export default function Link({ to, onClick, children, ...rest }) {
  return (
    <a href={to} {...rest} onClick={(e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
      e.preventDefault(); navigate(to); onClick?.(e)
    }}>{children}</a>
  )
}
