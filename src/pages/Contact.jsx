import { useState } from 'react'
import PageHero from '../components/PageHero'

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/YOUR_FORM_ID'

export default function Contact() {
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '', message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const set = field => e => setForm(f => ({ ...f, [field]: e.target.value }))

  const handleSubmit = async e => {
    e.preventDefault()
    setSubmitting(true)
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: `${form.firstName} ${form.lastName}`,
          email: form.email,
          phone: form.phone,
          message: form.message,
        }),
      })
      if (res.ok) setSubmitted(true)
    } catch {
      alert('Something went wrong. Please email us directly at info@learninggroveacademy.ca')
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
                  <p>10557 Keele Street Unit #5<br />Maple/Vaughan, ON L6A 0J5</p>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="ci-icon">📞</div>
                <div>
                  <strong>Phone</strong>
                  <p><a href="tel:2893044404">289-304-4404</a></p>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="ci-icon">✉️</div>
                <div>
                  <strong>Email</strong>
                  <p><a href="mailto:info@learninggroveacademy.ca">info@learninggroveacademy.ca</a></p>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="ci-icon">📷</div>
                <div>
                  <strong>Instagram</strong>
                  <p>
                    <a
                      href="https://www.instagram.com/learninggroveacademy"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      @learninggroveacademy
                    </a>
                  </p>
                </div>
              </div>

              <div style={{ marginTop: '24px', padding: '16px', background: '#fff', borderRadius: 'var(--radius-sm)', fontSize: '14px', color: 'var(--text-muted)', lineHeight: '1.6' }}>
                <strong style={{ display: 'block', marginBottom: '4px', color: 'var(--text)' }}>
                  Interested in enrolling?
                </strong>
                Spaces fill quickly. We recommend joining our waitlist to secure your
                child's spot while we're in touch.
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
                        placeholder="905-555-0000"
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
