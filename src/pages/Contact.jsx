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
                  <div className="ci-icon">📷</div>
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
