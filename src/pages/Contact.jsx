import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import { SITE, FORMS } from '../site'
import { submitForm } from '../forms'

export default function Contact() {
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '', message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(false)

  const set = field => e => setForm(f => ({ ...f, [field]: e.target.value }))

  const handleSubmit = async e => {
    e.preventDefault()
    setSubmitting(true)
    setError(false)
    try {
      await submitForm(FORMS.contact, {
        _subject: 'Website message',
        name: `${form.firstName} ${form.lastName}`,
        email: form.email,
        phone: form.phone,
        message: form.message,
      })
      setSubmitted(true)
    } catch {
      setError(true)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <PageHero
        label="Reach Out"
        title="Contact Us"
        subtitle="We'd love to hear from you. Whether you have questions about enrollment, programs, or just want to say hello — we're here."
      />

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-info-card">
              <h3>Get In Touch</h3>

              <div className="contact-info-item">
                <div className="ci-icon">📍</div>
                <div>
                  <strong>Address</strong>
                  <p>{SITE.addressLine1}<br />{SITE.addressLine2}</p>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="ci-icon">📞</div>
                <div>
                  <strong>Phone</strong>
                  <p><a href={SITE.phoneHref}>{SITE.phone}</a></p>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="ci-icon">✉️</div>
                <div>
                  <strong>Email</strong>
                  <p><a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="ci-icon">🕖</div>
                <div>
                  <strong>Hours</strong>
                  <p>{SITE.hours}</p>
                </div>
              </div>

              {SITE.instagram && (
                <div className="contact-info-item">
                  <div className="ci-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                      <defs>
                        <linearGradient id="ig-gradient" x1="0%" y1="100%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#feda75" />
                          <stop offset="25%" stopColor="#fa7e1e" />
                          <stop offset="50%" stopColor="#d62976" />
                          <stop offset="75%" stopColor="#962fbf" />
                          <stop offset="100%" stopColor="#4f5bd5" />
                        </linearGradient>
                      </defs>
                      <path fill="url(#ig-gradient)" d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                    </svg>
                  </div>
                  <div>
                    <strong>Instagram</strong>
                    <p>
                      <a href={SITE.instagram.url} target="_blank" rel="noopener noreferrer">
                        {SITE.instagram.handle}
                      </a>
                    </p>
                  </div>
                </div>
              )}

              <div style={{ marginTop: '24px', padding: '16px', background: '#fff', borderRadius: 'var(--radius-sm)', fontSize: '14px', color: 'var(--text-muted)', lineHeight: '1.6' }}>
                <strong style={{ display: 'block', marginBottom: '4px', color: 'var(--text)' }}>
                  Interested in enrolling?
                </strong>
                Join our waitlist and we'll contact you as spaces become available.
                <Link to="/waitlist" style={{ display: 'block', marginTop: '8px', color: 'var(--green)', fontWeight: 700 }}>
                  Join our Waitlist →
                </Link>
              </div>
            </div>

            <div className="contact-form-card">
              {submitted ? (
                <div className="form-success">
                  <div className="success-icon">✅</div>
                  <h4>Message Sent!</h4>
                  <p>
                    Thank you for reaching out. We'll be in touch with you shortly,
                    usually within one business day.
                  </p>
                </div>
              ) : (
                <>
                  <h3>Send Us a Message</h3>
                  <p className="subtitle">Fill in the form below and we'll get back to you soon.</p>

                  <form onSubmit={handleSubmit}>
                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="firstName">First Name</label>
                        <input
                          id="firstName"
                          type="text"
                          placeholder="Jane"
                          value={form.firstName}
                          onChange={set('firstName')}
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="lastName">Last Name</label>
                        <input
                          id="lastName"
                          type="text"
                          placeholder="Smith"
                          value={form.lastName}
                          onChange={set('lastName')}
                          required
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label htmlFor="email">Email *</label>
                      <input
                        id="email"
                        type="email"
                        placeholder="jane@example.com"
                        value={form.email}
                        onChange={set('email')}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="phone">Phone</label>
                      <input
                        id="phone"
                        type="tel"
                        placeholder="416-555-0000"
                        value={form.phone}
                        onChange={set('phone')}
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="message">Message *</label>
                      <textarea
                        id="message"
                        placeholder="Tell us about your child or ask us anything..."
                        value={form.message}
                        onChange={set('message')}
                        required
                      />
                    </div>

                    {error && (
                      <p className="form-error">
                        Sorry, your message could not be sent. Please email us at{' '}
                        <a href={`mailto:${SITE.email}`}>{SITE.email}</a> or call {SITE.phone}.
                      </p>
                    )}

                    <button
                      type="submit"
                      className="btn btn-primary form-submit"
                      disabled={submitting}
                    >
                      {submitting ? 'Sending…' : 'Send Message'}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
