import { track } from '../lib/track'
import { ROUTES, navigate } from '../router'

/** Every signup / pricing CTA links into checkout, so those clicks are tracked here in one place. */
const isSignupLink = (to) => typeof to === 'string' && (to === ROUTES.checkout || to.startsWith(`${ROUTES.checkout}?`))

/** Client-side link: plain clicks navigate in place, modified clicks keep browser behavior. */
export function Link({ to, onClick, ...props }) {
  return (
    <a
      href={to}
      onClick={(e) => {
        if (isSignupLink(to)) track('signup_clicked')
        onClick?.(e)
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
        e.preventDefault()
        navigate(to)
      }}
      {...props}
    />
  )
}
