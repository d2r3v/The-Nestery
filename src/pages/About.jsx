import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'

const WAITLIST_URL = 'https://app.himama.com/enrollments/new?account_id=learninggroveacademy'
const WIX = id => `https://static.wixstatic.com/media/${id}~mv2.jpg`

const values = [
  {
    icon: '❤️',
    title: 'Warm & Loving',
    desc: 'Every child deserves to feel safe, seen, and celebrated. We lead with empathy and create genuine connections.',
  },
  {
    icon: '🌱',
    title: 'Child-Led Learning',
    desc: 'We follow children\'s curiosity, building curriculum around what interests and excites each individual child.',
  },
  {
    icon: '🤝',
    title: 'Family Partnership',
    desc: 'We see parents as partners. Open communication and collaboration are at the heart of everything we do.',
  },
  {
    icon: '🏃',
    title: 'Active & Outdoors',
    desc: 'Movement and fresh air are essential. Children enjoy a minimum of two hours of outdoor play every day.',
  },
  {
    icon: '🍽️',
    title: 'Nourishing Meals',
    desc: 'Home-style cooked meals support growing bodies and help children develop healthy relationships with food.',
  },
  {
    icon: '🎓',
    title: 'Qualified Educators',
    desc: 'Our team of Registered Early Childhood Educators bring skill, passion, and dedication to every interaction.',
  },
]

export default function About() {
  return (
    <>
      <PageHero
        label="Who We Are"
        title="About Us"
        subtitle="A childcare centre built on genuine care, professional expertise, and an unwavering commitment to every child's wellbeing."
      />

      <section className="section">
        <div className="container">
          <div className="about-intro-grid">
            <div className="about-intro-image">
              <img
                src={WIX('763cd0_ccaac371880945d7a858465a5d957104')}
                alt="The Nestery outdoor play area"
              />
            </div>
            <div>
              <p className="section-label">Our Story</p>
              <h2 className="section-title">Welcome to The Nestery</h2>
              <p className="section-subtitle" style={{ marginBottom: '16px' }}>
                At The Nestery, we care deeply about creating a place where
                children feel happy, safe, and excited to come each day. We welcome
                toddlers and preschoolers, and we take pride in offering a warm,
                supportive environment that grows with them.
              </p>
              <p className="section-subtitle" style={{ marginBottom: '16px' }}>
                Our educators take the time to really get to know each child, including what they're
                interested in, how they like to learn, and what helps them feel confident.
                Learning here happens through play, hands-on experiences, and strong
                relationships.
              </p>
              <p className="section-subtitle" style={{ marginBottom: '28px' }}>
                Founded in 2021, we support children from first steps through kindergarten
                and Grade 1 preparation. We warmly invite families to visit and meet
                our team.
              </p>
              <Link to="/contact" className="btn btn-primary">Get In Touch</Link>
            </div>
          </div>

          {/* Values */}
          <div style={{ textAlign: 'center', maxWidth: '560px', margin: '0 auto 48px' }}>
            <p className="section-label">What We Believe</p>
            <h2 className="section-title">Our Values</h2>
          </div>
          <div className="values-grid">
            {values.map(v => (
              <div className="value-card" key={v.title}>
                <div className="icon">{v.icon}</div>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>

          {/* Director */}
          <div className="director-card">
            <div className="director-avatar">👩‍🏫</div>
            <div>
              <h3>Meghan</h3>
              <p className="role">Director</p>
              <blockquote>
                "Experiencing The Nestery as both an educator and a parent
                has deepened my appreciation for the loving, stimulating, and inclusive
                environment we offer every child. We believe in planting the seeds for
                lifelong learning, confidence, and curiosity."
              </blockquote>
              <p style={{ marginTop: '12px', fontSize: '14px', color: 'var(--text-muted)' }}>
                Meghan holds a professional Early Childhood Education qualification from
                Durham College and has been with the academy since its 2021 inception.
                Her background includes working as a Registered Early Childhood Educator
                with infants through preschoolers.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-banner">
        <div className="container">
          <h2>Come Meet Our Team</h2>
          <p>
            We'd love to show you around and answer any questions you have about
            life at The Nestery.
          </p>
          <div className="cta-actions">
            <a href={WAITLIST_URL} target="_blank" rel="noopener noreferrer" className="btn btn-white">
              Join our Waitlist
            </a>
            <Link to="/contact" className="btn btn-outline-white">
              Book a Visit
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
