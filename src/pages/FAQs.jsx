import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import { SITE } from '../site'

const faqs = [
  {
    q: 'What is The Nestery?',
    a: `The Nestery Child Care Centre is an early learning centre in ${SITE.city} for children ${SITE.ages}. We believe every child deserves a safe, nurturing, and inspiring place to grow, learn, and belong, and our programs follow an emergent, play-based approach that begins with children’s interests, ideas, questions, and natural curiosity.`,
  },
  {
    q: 'What age groups do you accept?',
    a: 'We offer three programs: Infant Room (6 months – 18 months), Toddler Room (18 months – 2.5 years), and Preschool Room (2.5 – 4 years).',
  },
  {
    q: 'What are your educator-to-child ratios?',
    a: 'Infant Room: 1 educator to 3 children. Toddler Room: 1 educator to 5 children. Preschool Room: 1 educator to 8 children.',
  },
  {
    q: 'Are you open yet?',
    a: 'We are getting ready to welcome our first families. Join our waitlist and we will contact you as spaces become available in your child’s room.',
  },
  {
    q: 'How do I join the waitlist?',
    a: 'Fill out the Join Our Waitlist form on this website with your contact information and your child’s name and date of birth. If you have more than one child, you can add them all on the same form.',
  },
  {
    q: 'What is your approach to learning?',
    a: 'Our programs are designed around an emergent, play-based approach, complemented by intentional teaching and thoughtfully planned learning experiences. They are informed by How Does Learning Happen? Ontario’s Pedagogy for the Early Years, the Ontario Early Years Framework, Think, Feel, Act, and Early Learning for Every Child Today (ELECT).',
  },
  {
    q: 'Who are your educators?',
    a: 'The heart of The Nestery is our team. Our educators build warm and trusting relationships with children, listen to their ideas, encourage curiosity and independence, and partner with families to support each child’s development. They reflect on their practice and continue learning professionally.',
  },
  {
    q: 'How will I know what my child is learning?',
    a: 'Our educators observe and document children’s learning through photographs, artwork, conversations, projects, and displays. We maintain open communication with families and welcome your ideas, experiences, cultures, and traditions.',
  },
  {
    q: 'What are your operating hours and fees?',
    a: `Please contact us at ${SITE.phone} or ${SITE.email} for information about hours, fees, and the Canada-Wide Early Learning and Child Care (CWELCC) program.`,
  },
  {
    q: 'Where are you located?',
    a: `We are located at ${SITE.addressLine1}, ${SITE.addressLine2}.`,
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
        subtitle="Everything you need to know about our programs, enrollment, and daily life at The Nestery."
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
              <Link to="/waitlist" className="btn btn-outline">
                Join Waitlist
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
