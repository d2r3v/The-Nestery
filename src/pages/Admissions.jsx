import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'

const steps = [
  { icon: '🏡', title: 'Visit Our Centre', desc: 'All families visit the centre before enrollment to learn about our policies, philosophy, and enrollment procedures.' },
  { icon: '📝', title: 'Join the Waitlist', desc: 'Spaces are offered as vacancies become available, with priority for siblings of children currently enrolled.' },
  { icon: '📂', title: 'Complete Registration', desc: 'Once admission is confirmed, complete the registration package, including your child’s up-to-date immunization record.' },
]

export default function Admissions() {
  return (
    <>
      <PageHero
        label="Enrolling at The Nestery"
        title="Admissions & Registration"
        subtitle="Thank you for your interest in The Nestery Child Care Centre."
      />

      <section className="section">
        <div className="container">
          <div className="values-grid" style={{ marginTop: 0, marginBottom: '56px' }}>
            {steps.map((s, i) => (
              <div className="value-card" key={s.title}>
                <div className="icon">{s.icon}</div>
                <h3>{i + 1}. {s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>

          <div className="prose-split">
            <div>
              <p className="section-label">Admissions</p>
              <h2 className="section-title">Visiting &amp; Enrollment</h2>
              <img
                className="prose-split-img"
                src="/images/girl-wooden-toys.jpg"
                alt="Smiling girl playing with wooden toys"
              />
            </div>
            <div className="prose">
              <p>
                We would like to take the opportunity to thank you for your interest in
                The Nestery Child Care Centre. We would like to ensure that all families
                visit our centre prior to enrollment to ensure that the parents
                understand the centre’s policies, philosophy and enrollment procedures.
              </p>
              <p>
                We would like to welcome you to arrange a time and day to come and visit
                our centre at your earliest convenience. Tour times are available Monday
                to Friday, between 9:00 a.m. &amp; 11:30 a.m. and again between 2:30 p.m.
                and 5:00 p.m.
              </p>
              <p>
                The Nestery Child Care Centre will accept new children only when there
                are vacancies. These admissions will be on a first come, first serve
                basis, giving priority to siblings of children currently enrolled. No
                family will be discriminated against on the basis of race, language,
                culture, gender, sexual orientation or special need.
              </p>
              <p>
                We do our best to ensure our waiting list is current and up-to-date by
                contacting families every three months to see if they are still
                interested in enrolling or if alternate care has been found.
              </p>
            </div>
          </div>

          <div className="philosophy-banner" style={{ marginTop: '48px', marginBottom: 0 }}>
            <div className="big-icon">📋</div>
            <div>
              <h3>Registration &amp; Immunization</h3>
              <p>
                Once your admission for your child has been confirmed, you will be
                required to complete your registration package in full, including a copy
                of your child’s up-to-date immunization card. For parents who choose not
                to immunize, exemptions are to be documented as follows on a Ministry
                approved form:
              </p>
              <ul className="check-list">
                <li>
                  For medical exemptions, a legally qualified medical practitioner must
                  complete the “Statement of Medical Exemption Form”.
                </li>
                <li>
                  For religious or philosophical exemptions, a “Statement of Conscience
                  or Religious Belief Form” must be completed by a “Commissioner for
                  taking affidavits” (i.e. it must be notarized).
                </li>
              </ul>
              <p>All forms and information must be submitted prior to your child’s start date.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-banner">
        <div className="container">
          <h2>Contact Us Today for More Admission Information!</h2>
          <p>
            Have a question about enrollment or want to book a visit? We’d love to hear
            from you.
          </p>
          <div className="cta-actions">
            <Link to="/contact" className="btn btn-white">
              Contact Us
            </Link>
            <Link to="/waitlist" className="btn btn-outline-white">
              Join our Waitlist
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
