import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  const links = [
    { to: '/', label: 'Home' },
    { to: '/programs', label: 'Programs' },
    { to: '/gallery', label: 'Gallery' },
    { to: '/about', label: 'About' },
    { to: '/faqs', label: 'FAQs' },
    { to: '/contact', label: 'Contact' },
  ]

  return (
    <nav className="navbar">
      <div className="container">
        <NavLink to="/" className="nav-logo" onClick={() => setOpen(false)}>
          <img src="/logo-mark.png" alt="" width="48" height="48" />
          <span className="nav-logo-text">
            The Nestery
            <small>Child Care Centre</small>
          </span>
        </NavLink>

        {/* Desktop nav */}
        <div className="nav-desktop">
          <ul className="nav-links">
            {links.map(l => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  end={l.to === '/'}
                  className={({ isActive }) => isActive ? 'active' : ''}
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <Link to="/waitlist" className="btn btn-primary nav-cta">
            Join Waitlist
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="nav-hamburger"
          aria-label="Toggle menu"
          onClick={() => setOpen(o => !o)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`nav-mobile ${open ? 'open' : ''}`}>
        {links.map(l => (
          <NavLink
            key={l.to}
            to={l.to}
            end={l.to === '/'}
            onClick={() => setOpen(false)}
          >
            {l.label}
          </NavLink>
        ))}
        <Link to="/waitlist" className="btn btn-primary" onClick={() => setOpen(false)}>
          Join Waitlist
        </Link>
      </div>
    </nav>
  )
}
