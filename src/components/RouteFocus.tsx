import { useEffect, useRef } from 'react'
import { matchPath, useLocation } from 'react-router'

export default function RouteFocus() {
  const { pathname } = useLocation()
  const isTripDialog = matchPath('/trips/new', pathname)
    || matchPath('/trips/:tripId/edit', pathname)
  const pagePath = isTripDialog ? '/trips' : pathname
  const previousPath = useRef(pagePath)

  useEffect(() => {
    if (previousPath.current === pagePath) return
    previousPath.current = pagePath

    if (!document.querySelector('dialog[open]')) {
      document.getElementById('main-content')?.focus({ preventScroll: true })
      window.scrollTo(0, 0)
    }
  }, [pagePath])

  return null
}
