import { Link } from 'react-router-dom'

const WAITLIST_URL = 'https://app.himama.com/enrollments/new?account_id=learninggroveacademy'
const INSTAGRAM_URL = 'https://www.instagram.com/learninggroveacademy'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <img
              src="https://static.wixstatic.com/media/763cd0_25819540db5d4d42999e6a2037ab47f9~mv2.png"
              alt="The Nestery"
              onError={e => { e.target.style.display = 'none' }}
            />
            <p>
              A warm, enriching early childhood education centre where every child
              is supported to explore, grow, and thrive at their own pace.
            </p>
            <div className="footer-social">
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/faqs">FAQs</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4>Programs</h4>
            <ul className="footer-links">
              <li><Link to="/programs">Toddler Room</Link></li>
              <li><Link to="/programs">Preschool Room</Link></li>
            </ul>
          </div>

          <div>
            <h4>Contact Us</h4>
            <div className="footer-contact">
              <div className="footer-contact-item">
                <span className="icon">📍</span>
                <span>10557 Keele Street Unit #5,<br />Maple/Vaughan, ON L6A 0J5</span>
              </div>
              <div className="footer-contact-item">
                <span className="icon">📞</span>
                <a href="tel:2893044404">289-304-4404</a>
              </div>
              <div className="footer-contact-item">
                <span className="icon">✉️</span>
                <a href="mailto:info@learninggroveacademy.ca">info@learninggroveacademy.ca</a>
              </div>
            </div>
            <a
              href={WAITLIST_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-accent"
              style={{ marginTop: '20px' }}
            >
              Join Our Waitlist
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2025 The Nestery. All rights reserved.</span>
          <span>Maple/Vaughan, ON</span>
        </div>
      </div>
    </footer>
  )
}
