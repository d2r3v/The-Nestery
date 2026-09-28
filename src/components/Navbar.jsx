import { useState } from 'react'
import { NavLink } from 'react-router-dom'

const WAITLIST_URL = 'https://app.himama.com/enrollments/new?account_id=learninggroveacademy'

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
          <img
            src="https://static.wixstatic.com/media/763cd0_25819540db5d4d42999e6a2037ab47f9~mv2.png"
            alt="The Nestery"
            onError={e => { e.target.style.display = 'none' }}
          />
          <span>The Nestery</span>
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
          <a href={WAITLIST_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary nav-cta">
            Join Waitlist
          </a>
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
        <a href={WAITLIST_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
          Join Waitlist
        </a>
      </div>
    </nav>
  )
}
