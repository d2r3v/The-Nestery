import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

export const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/programs', label: 'Programs' },
  { to: '/educators', label: 'Our Educators' },
  { to: '/admissions', label: 'Admissions & Registration' },
  { to: '/nutrition', label: 'Nutrition' },
  { to: '/parent-resources', label: 'Parent Resources' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/faqs', label: 'FAQs' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <header className="brand-bar">
        <div className="container">
          <NavLink to="/" className="nav-logo" onClick={() => setOpen(false)}>
            <img src="/logo-mark.png" alt="" width="84" height="84" />
            <span className="nav-logo-text">
              The Nestery
              <small>Child Care Centre</small>
            </span>
          </NavLink>

          <Link to="/waitlist" className="btn btn-primary nav-cta">
            Join Waitlist
          </Link>

          {/* Mobile hamburger */}
          <button
            className="nav-hamburger"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen(o => !o)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>

        {/* Mobile menu */}
        <div className={`nav-mobile ${open ? 'open' : ''}`}>
          {NAV_LINKS.map(l => (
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
      </header>

      {/* Desktop tabs */}
      <nav className="navbar">
        <div className="container">
          <ul className="nav-links">
            {NAV_LINKS.map(l => (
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
        </div>
      </nav>
    </>
  )
}
