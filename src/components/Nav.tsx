import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'

const links = [
  { to: '/pace-427', label: 'Pace 427' },
  { to: '/pace-gt', label: 'Pace GT' },
  { to: '/pace-skeleton', label: 'Skeleton' },
  { to: '/build', label: 'Build & Rego' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="nav">
      <div className="container nav-inner" style={{ position: 'relative' }}>
        <Link to="/" className="nav-brand">
          <span>
            Absolute <b>Pace</b>
          </span>
          <span className="nav-sub">Hand Crafted Supercars</span>
        </Link>
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="site-menu" className={`nav-links${open ? ' open' : ''}`} aria-label="Site">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} onClick={() => setOpen(false)}>
              {l.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
