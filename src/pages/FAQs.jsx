import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'

const WAITLIST_URL = 'https://app.himama.com/enrollments/new?account_id=learninggroveacademy'

const faqs = [
  {
    q: 'What is The Nestery?',
    a: 'At The Nestery, we care for children ages 18 months to 4 years in a warm, nurturing environment that honours their natural curiosity and need for connection. We follow an emergent, play-based approach where curriculum builds around children\'s interests and developmental stages, and outdoor time is prioritized every single day.',
  },
  {
    q: 'What age groups do you accept?',
    a: 'We accept children from 18 months up to 4 years of age across two rooms: Toddler Room (18 months–2.5 years) and Preschool Room (2.5–4 years).',
  },
  {
    q: 'Are you part of the CWELCC program?',
    a: 'Please contact us directly at info@learninggroveacademy.ca or 289-304-4404 for the most up-to-date information on our participation in the Canada-Wide Early Learning and Child Care (CWELCC) program and applicable fee subsidies.',
  },
  {
    q: "What are your educators' qualifications?",
    a: 'Our teaching team is made up of Registered Early Childhood Educators (RECEs) who hold professional ECE qualifications. Our Director, Meghan, holds an ECE qualification from Durham College and has worked with children from infancy through preschool age. All staff are passionate about early childhood development.',
  },
  {
    q: 'What is the child-to-educator ratio?',
    a: 'We maintain safe, regulated ratios in every room: Toddler Room (1:5 with 3 educators, max 15 children) and Preschool Room (1:8 with 2 educators, max 16 children).',
  },
  {
    q: 'What are your operating hours?',
    a: 'Please contact us at 289-304-4404 or info@learninggroveacademy.ca for current operating hours. We\'re happy to discuss scheduling options that work for your family.',
  },
  {
    q: 'How can I enroll my child at The Nestery?',
    a: 'The best way to get started is to join our waitlist via the "Join our Waitlist" button on our website, which takes you to our HiMama registration portal. You can also contact us directly by phone or email, and we\'ll guide you through the enrollment process.',
  },
  {
    q: 'Do you offer nutritious meals?',
    a: 'Yes! We provide home-style cooked meals for all children. We believe nourishing, freshly prepared meals are an important part of the day, supporting healthy growth and helping children develop positive relationships with food.',
  },
  {
    q: 'Is there outdoor playtime at The Nestery?',
    a: 'Absolutely. Children receive a minimum of two hours of outdoor play every day, weather permitting. We believe that fresh air, movement, and outdoor discovery are essential to healthy development and happiness.',
  },
  {
    q: 'How do you communicate with parents?',
    a: 'We use the HiMama platform to keep families informed and connected throughout the day. Through HiMama, you\'ll receive real-time updates, photos, activity reports, and daily summaries. Our educators also welcome conversations at drop-off and pick-up, and the management team is always available by phone or email.',
  },
  {
    q: 'Where is The Nestery located?',
    a: 'We are located at 10557 Keele Street, Unit #5, in Maple/Vaughan, Ontario (L6A 0J5). You can reach us at 289-304-4404 or info@learninggroveacademy.ca.',
  },
  {
    q: 'What makes The Nestery special?',
    a: 'What sets us apart is the genuine warmth and dedication of our team. We don\'t just care for children. We truly get to know each child and family. Our emergent curriculum means learning follows the child, not the other way around. We also offer home-cooked meals, daily outdoor time, and a management team that is always present and responsive. Many families tell us it feels like a second home.',
  },
]

export default function FAQs() {
  const [open, setOpen] = useState(null)

  const toggle = i => setOpen(prev => prev === i ? null : i)

  return (
    <>
      <PageHero
        label="Got Questions?"
        title="Frequently Asked Questions"
        subtitle="Everything you need to know about our programs, enrollment, meals, and daily life at The Nestery."
      />

      <section className="section">
        <div className="container" style={{ maxWidth: '760px' }}>
          <div className="faq-list">
            {faqs.map((f, i) => (
              <div className="faq-item" key={i}>
                <button
                  className={`faq-question ${open === i ? 'open' : ''}`}
                  onClick={() => toggle(i)}
                >
                  <span>{f.q}</span>
                  <span className="faq-chevron">▾</span>
                </button>
                <div className={`faq-answer ${open === i ? 'open' : ''}`}>
                  <p>{f.a}</p>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '48px', textAlign: 'center', padding: '32px', background: 'var(--green-light)', borderRadius: 'var(--radius)' }}>
            <p style={{ fontSize: '17px', fontWeight: '600', marginBottom: '8px' }}>Still have questions?</p>
            <p style={{ fontSize: '14px', color: 'var(--text-muted)', marginBottom: '20px' }}>
              We're always happy to chat. Reach out and we'll get back to you promptly.
            </p>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/contact" className="btn btn-primary">Contact Us</Link>
              <a href={WAITLIST_URL} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                Join Waitlist
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
