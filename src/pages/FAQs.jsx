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
    q: 'How many children are in a class?',
    a: 'Groups are determined by the Ministry of Education. Groups are kept small to promote a friendly learning experience. Staffing in the room is based on the number of children in each program. Ratios are always followed to protect your child. Please see the Programs page for ratios specific to each age group.',
  },
  {
    q: 'Do I have to pick up my child if he/she is sick?',
    a: 'Yes. We like to promote a safe and healthy environment for all children. We follow Toronto Public Health Guidelines and request that you keep your child home until they are feeling better. This ensures that they, as well as the other children at our centre, are healthy and safe.',
  },
  {
    q: 'What are the deadlines for drop-off and pick-up?',
    a: 'Children should arrive at the centre no later than 10:30 a.m. so they are able to enjoy the planned activities for the day. The centre closes at 6:00 p.m. and late fees will be charged for late pick-up. Please respect that our teachers also have their own lives to get home to as well.',
  },
  {
    q: 'What happens if I am late picking up my child?',
    a: 'We close at 6:00 p.m. A late fee of $1.00 for each minute is charged between 6:00 p.m. – 6:10 p.m. Afterwards, a charge of $2.00 per minute until pick-up will apply. All late fees are to be paid directly to the teacher staying late with your child upon pick up. There will always be 2 teachers staying back until childcare is locked.',
  },
  {
    q: 'Do I have to pay fees while my child is home ill or on vacation?',
    a: 'Yes. You are responsible for fees the entire time your child is enrolled, and not just when they attend.',
  },
  {
    q: 'How are fees processed?',
    a: 'Your childcare fees are to be paid monthly by Debit Interac. You will receive a monthly fee memo which outlines your childcare fees for the month. All payments must be paid by the 7th of each month to avoid disruption in your child care fees. If you are unable to pay by the 7th of each month you may request an extension of payment from the childcare supervisor. A $2.00/day late fee will apply until balance is paid in full. Monthly payment cannot be moved into the following month.',
  },
  {
    q: 'Is your centre enrolled in the Canada-Wide Early Learning & Child Care (CWELCC) program?',
    a: 'Yes. The Nestery Child Care Centre has enrolled in the CWELCC program. We believe that child care provides a strong foundation for Early Childhood Development and well-being of children while parents work. We are committed to providing child care services that meet the needs of your children and families. Participating in the CWELCC System will help us continue to provide high quality child care that is accessible, affordable, inclusive and sustainable. Children under 6 years of age are eligible for this program. Children who turn 6 years old between January and June are eligible until June 30th if they are enrolled in a Preschool or Kindergarten Program.',
  },
  {
    q: 'What happens if my child cries?',
    a: 'Each child transitions at their own pace and in their own way. We will comfort your child as you leave in the morning and redirect their attention to fun and interesting activities. We will give your child the reassurance that you will return as soon as you can and even give them a “big hug”.',
  },
  {
    q: 'What if I have comments or concerns about the childcare?',
    a: 'All feedback is welcome and seriously considered. You can contact the centre supervisor concerning your child’s care at any time.',
  },
  {
    q: 'What are your operating hours and fees?',
    a: `We are open ${SITE.hours}. The Nestery is part of the Canada-Wide Early Learning and Child Care (CWELCC) program, and fees are ${SITE.cwelccFee}. For more information, please contact us at ${SITE.phone} or ${SITE.email}.`,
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
