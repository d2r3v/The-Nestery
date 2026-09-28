import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'

const WAITLIST_URL = 'https://app.himama.com/enrollments/new?account_id=learninggroveacademy'
const WIX = id => `https://static.wixstatic.com/media/${id}~mv2.jpg`

const programs = [
  {
    img: '763cd0_b6e5153a69394119b7fc6ea3bcacbe96',
    icon: '🧸',
    name: 'Toddler Room',
    age: '18 Months – 2.5 Years',
    capacity: 'Maximum 15 children',
    ratio: '1:5 child-to-teacher ratio',
    educators: '3 educators',
    desc: 'Our Toddler Room is designed for curious, energetic little ones who are ready to explore their world with growing independence. Through hands-on activities, music, and movement, we support the development of motor skills and early language. Our warm and responsive educators provide the consistency and encouragement toddlers need to thrive.',
  },
  {
    img: '763cd0_98746ffaf6f44cbcae6f6bb847b5ed76',
    icon: '🖍️',
    name: 'Preschool Room',
    age: '2.5 – 4 Years',
    capacity: 'Maximum 16 children',
    ratio: '1:8 child-to-teacher ratio',
    educators: '2 educators',
    desc: 'Our Preschool Room is where growing minds begin to blossom! Designed for children ages 2.5 to 4 years, this program supports the exciting transition from toddlerhood to early childhood. We focus on early literacy, social-emotional skills, and play-based learning in a stimulating, well-resourced environment that invites creativity and discovery.',
  },
]

export default function Programs() {
  return (
    <>
      <PageHero
        label="What We Offer"
        title="Our Programs"
        subtitle="Each room is tailored to a specific age group, with dedicated educators, appropriate ratios, and environments built to inspire growth."
      />

      <section className="section">
        <div className="container">
          <div className="philosophy-banner">
            <div className="big-icon">🌱</div>
            <div>
              <h3>Emergent Play-Based Curriculum</h3>
              <p>
                We believe every child is unique and grows at their own pace.
                Our Emergent Play-Based Curriculum builds learning around children's
                natural interests and developmental stages, fostering curiosity,
                independence, and a lifelong love of learning. Children receive a
                minimum of two hours of outdoor play daily (weather permitting)
                and enjoy home-style cooked meals.
              </p>
            </div>
          </div>

          {programs.map((p, i) => (
            <div className="program-detail-card" key={p.name}>
              <div className="program-detail-img">
                <img src={WIX(p.img)} alt={p.name} />
              </div>
              <div className="program-detail-inner">
              <div className="program-detail-body">
                <div className="program-detail-header">
                  <span className="icon">{p.icon}</span>
                  <div>
                    <h2>{p.name}</h2>
                    <span className="age">{p.age}</span>
                  </div>
                </div>
                <p>{p.desc}</p>
              </div>
              <div className="program-stats">
                <div className="program-stat-row">
                  <span className="stat-icon">👶</span>
                  <div>
                    <strong>{p.capacity}</strong>
                    <span>Group size</span>
                  </div>
                </div>
                <div className="program-stat-row">
                  <span className="stat-icon">👩‍🏫</span>
                  <div>
                    <strong>{p.ratio}</strong>
                    <span>{p.educators}</span>
                  </div>
                </div>
                <div className="program-stat-row">
                  <span className="stat-icon">🌿</span>
                  <div>
                    <strong>Play-Based Learning</strong>
                    <span>Emergent curriculum</span>
                  </div>
                </div>
                <div className="program-stat-row">
                  <span className="stat-icon">☀️</span>
                  <div>
                    <strong>2+ Hours Outdoor Play</strong>
                    <span>Daily, weather permitting</span>
                  </div>
                </div>
              </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="cta-banner">
        <div className="container">
          <h2>Ready to Enroll?</h2>
          <p>
            Spaces fill quickly. Join our waitlist today to secure your child's
            spot at The Nestery.
          </p>
          <div className="cta-actions">
            <a href={WAITLIST_URL} target="_blank" rel="noopener noreferrer" className="btn btn-white">
              Join our Waitlist
            </a>
            <Link to="/contact" className="btn btn-outline-white">
              Ask a Question
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
