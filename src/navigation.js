// Scroll and move keyboard focus without navigating to a fragment URL.
export function goToSection(id, instant = false) {
  const el = document.getElementById(id === 'top' ? 'home' : id)
  if (!el) return
  el.tabIndex = -1
  el.focus({ preventScroll: true })
  el.scrollIntoView({ behavior: instant ? 'instant' : 'auto' })
}

// Support previously shared bookmarks while keeping the address bar clean.
export function consumeFragment() {
  const id = location.hash.slice(1)
  history.replaceState(null, '', '/')
  return id
}
