import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import { SITE, FORMSPREE, PROGRAMS } from '../site'
import { submitForm } from '../forms'

const emptyChild = () => ({ firstName: '', lastName: '', dob: '' })
const today = new Date().toISOString().slice(0, 10)

export default function Waitlist() {
  const [parent, setParent] = useState({ firstName: '', lastName: '', email: '', phone: '' })
  const [children, setChildren] = useState([emptyChild()])
  const [startDate, setStartDate] = useState('')
  const [notes, setNotes] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState(false)

  const setParentField = field => e => setParent(p => ({ ...p, [field]: e.target.value }))
  const setChildField = (i, field) => e =>
    setChildren(cs => cs.map((c, j) => (j === i ? { ...c, [field]: e.target.value } : c)))
  const addChild = () => setChildren(cs => [...cs, emptyChild()])
  const removeChild = i => setChildren(cs => cs.filter((_, j) => j !== i))

  const handleSubmit = async e => {
    e.preventDefault()
    setSubmitting(true)
    setError(false)
    const data = {
      _subject: `Waitlist: ${parent.firstName} ${parent.lastName}`,
      parent_name: `${parent.firstName} ${parent.lastName}`,
      email: parent.email,
      phone: parent.phone,
      number_of_children: children.length,
      preferred_start_date: startDate || 'Not specified',
      notes,
    }
    children.forEach((c, i) => {
      data[`child_${i + 1}_name`] = `${c.firstName} ${c.lastName}`
      data[`child_${i + 1}_date_of_birth`] = c.dob
    })
    try {
      await submitForm(FORMSPREE.waitlist, data)
      setSubmitted(true)
      window.scrollTo(0, 0)
    } catch {
      setError(true)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <PageHero
        label="Enrollment"
        title="Join Our Waiting List"
        subtitle={`We're getting ready to welcome our first families. Add your child to our waitlist and we'll contact you as spaces become available.`}
      />

      <section className="section">
        <div className="container waitlist-layout">
          <div className="contact-form-card">
            {submitted ? (
              <div className="form-success">
                <div className="success-icon">✅</div>
                <h4>You're on the list!</h4>
                <p>
                  Thank you for your interest in The Nestery. We've received your
                  information and will be in touch as spaces become available.
                </p>
                <Link to="/" className="btn btn-primary" style={{ marginTop: '20px' }}>Back to Home</Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h3 className="form-section-title">Your Information</h3>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="p-first">First Name *</label>
                    <input id="p-first" type="text" autoComplete="given-name" value={parent.firstName} onChange={setParentField('firstName')} required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="p-last">Last Name *</label>
                    <input id="p-last" type="text" autoComplete="family-name" value={parent.lastName} onChange={setParentField('lastName')} required />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="p-email">Email *</label>
                    <input id="p-email" type="email" autoComplete="email" placeholder="jane@example.com" value={parent.email} onChange={setParentField('email')} required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="p-phone">Phone Number *</label>
                    <input id="p-phone" type="tel" autoComplete="tel" placeholder="416-555-0000" value={parent.phone} onChange={setParentField('phone')} required />
                  </div>
                </div>

                <h3 className="form-section-title">Child Information</h3>
                {children.map((c, i) => (
                  <fieldset className="child-fieldset" key={i}>
                    {children.length > 1 && (
                      <legend>
                        Child {i + 1}
                        <button type="button" className="link-btn" onClick={() => removeChild(i)}>Remove</button>
                      </legend>
                    )}
                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor={`c${i}-first`}>Child's First Name *</label>
                        <input id={`c${i}-first`} type="text" value={c.firstName} onChange={setChildField(i, 'firstName')} required />
                      </div>
                      <div className="form-group">
                        <label htmlFor={`c${i}-last`}>Child's Last Name *</label>
                        <input id={`c${i}-last`} type="text" value={c.lastName} onChange={setChildField(i, 'lastName')} required />
                      </div>
                    </div>
                    <div className="form-group">
                      <label htmlFor={`c${i}-dob`}>Date of Birth *</label>
                      <input id={`c${i}-dob`} type="date" max={today} value={c.dob} onChange={setChildField(i, 'dob')} required />
                    </div>
                  </fieldset>
                ))}
                <button type="button" className="link-btn add-child" onClick={addChild}>
                  ⊕ Add additional child
                </button>

                <h3 className="form-section-title">Additional Details <span className="optional">(optional)</span></h3>
                <div className="form-group">
                  <label htmlFor="start">Preferred Start Date</label>
                  <input id="start" type="date" min={today} value={startDate} onChange={e => setStartDate(e.target.value)} />
                </div>
                <div className="form-group">
                  <label htmlFor="notes">Anything else we should know?</label>
                  <textarea id="notes" value={notes} onChange={e => setNotes(e.target.value)} placeholder="Questions, scheduling needs, or anything about your child..." />
                </div>

                {error && (
                  <p className="form-error">
                    Sorry, your information could not be sent. Please email us at{' '}
                    <a href={`mailto:${SITE.email}`}>{SITE.email}</a> or call {SITE.phone}.
                  </p>
                )}

                <button type="submit" className="btn btn-primary form-submit" disabled={submitting}>
                  {submitting ? 'Submitting…' : 'Join the Waitlist'}
                </button>
              </form>
            )}
          </div>

          <aside className="contact-info-card">
            <h3>Our Programs</h3>
            {PROGRAMS.map(p => (
              <div className="contact-info-item" key={p.slug}>
                <div className="ci-icon">{p.icon}</div>
                <div>
                  <strong>{p.name}</strong>
                  <p>{p.age}</p>
                </div>
              </div>
            ))}
            <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.6, marginTop: '8px' }}>
              Questions? Call us at <a href={SITE.phoneHref}>{SITE.phone}</a> or
              email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
            </p>
          </aside>
        </div>
      </section>
    </>
  )
}
