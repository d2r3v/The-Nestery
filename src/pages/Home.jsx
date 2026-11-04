import { Link } from 'react-router-dom'
import { SITE, PROGRAMS } from '../site'

const feelings = ['Safe', 'Seen', 'Heard', 'Supported', 'Curious', 'Confident']

const ratios = [
  { room: 'Infant Room', ages: '6m – 18m', ratio: '1:3', label: 'Infant Ratio' },
  { room: 'Toddler Room', ages: '18m – 2.5 yrs', ratio: '1:5', label: 'Toddler Ratio' },
  { room: 'Preschool Room', ages: '2.5 yrs – 4 yrs', ratio: '1:8', label: 'Preschool Ratio' },
]

const galleryPreview = [
  '/images/finger-painting.webp',
  '/images/toddlers-walking.jpg',
  '/images/block-tower.jpg',
  '/images/outdoor-discovery.jpg',
]

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="container">
          <div>
            <div className="hero-badge">
              <span>🌿</span> Welcome to The Nestery Child Care Centre
            </div>
            <h1>
              Play, Learn,<br />
              <span>Grow, Repeat!</span>
            </h1>
            <p>
              Every child deserves a safe, nurturing, and inspiring environment where
              they can grow, learn, and thrive. Our Infant, Toddler, and Preschool
              programs in Toronto, Ontario, welcome children from {SITE.ages},
              supporting each child’s unique development through meaningful play,
              exploration, and discovery.
            </p>
            <div className="hero-actions">
              <Link to="/waitlist" className="btn btn-primary">
                Join our Waitlist
              </Link>
              <Link to="/programs" className="btn btn-outline">
                Our Programs
              </Link>
            </div>
          </div>
          <div className="hero-mosaic">
            <div className="hero-mosaic-main">
              <img src="/images/classroom-circle.webp" alt="Educator playing a game with preschool children on a classroom rug" />
            </div>
            <div className="hero-mosaic-sm">
              <img src="/images/finger-painting.webp" alt="Child finger painting" />
            </div>
            <div className="hero-mosaic-sm">
              <img src="/images/garden.webp" alt="Preschoolers exploring a garden" />
            </div>
            <div className="hero-mosaic-badge">
              <span>🌟</span> Now accepting waitlist registrations
            </div>
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <section className="stats-strip">
        <div className="container">
          <div className="stats-strip-grid">
            {ratios.map(r => (
              <div className="strip-stat" key={r.room}>
                <em>{r.room} ({r.ages})</em>
                <strong>{r.ratio}</strong>
                <span>{r.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Welcome */}
      <section className="section">
        <div className="container">
          <div className="welcome-grid">
            <div className="welcome-image">
              <img src="/images/toddlers-walking.jpg" alt="Two toddlers walking hand in hand" />
            </div>
            <div className="welcome-text">
              <p className="section-label">Welcome</p>
              <h2 className="section-title">A Place to Grow, Learn, and Belong</h2>
              <p className="section-subtitle">
                From their earliest days with us, we take the time to know each child
                as an individual: their personality, interests, strengths, needs, and
                unique way of learning. We believe children learn best when they are
                given the freedom to play, explore, wonder, create, and build
                meaningful relationships.
              </p>
              <p className="section-subtitle" style={{ marginTop: '16px' }}>
                Our programs for Infants, Toddlers, and Preschoolers are guided by an
                emergent, play-based approach that begins with children's interests,
                ideas, questions, and natural curiosity. Our educators observe, listen,
                and thoughtfully respond to what children are discovering, creating
                meaningful experiences that extend their learning and encourage them
                to explore the world around them.
              </p>
              <div style={{ marginTop: '28px' }}>
                <Link to="/about" className="btn btn-primary">Our Philosophy</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Everyday learning */}
      <section className="section section-warm">
        <div className="container narrow-center">
          <p className="section-label">Everyday Moments</p>
          <h2 className="section-title">Every Moment Is a Chance to Learn</h2>
          <p className="section-subtitle">
            Whether building with blocks, investigating nature, creating art,
            exploring music, listening to stories, engaging in STEAM experiences, or
            learning alongside friends, everyday moments become opportunities to
            develop new skills, make connections, solve problems, and deepen
            understanding.
          </p>
          <p className="section-subtitle" style={{ marginTop: '16px' }}>
            Through caring relationships and intentional learning experiences, we
            support children as they develop confidence, independence, creativity,
            communication, and a lifelong love of learning.
          </p>
          <p className="feelings-intro">
            Most importantly, we strive to create an environment where every child feels:
          </p>
          <ul className="feelings">
            {feelings.map(f => <li key={f}>{f}.</li>)}
          </ul>
        </div>
      </section>

      {/* Programs */}
      <section className="section">
        <div className="container">
          <div className="narrow-center">
            <p className="section-label">Our Programs</p>
            <h2 className="section-title">Infant, Toddler &amp; Preschool</h2>
            <p className="section-subtitle">
              Each room is designed around an emergent, play-based approach,
              complemented by intentional teaching and thoughtfully planned
              learning experiences.
            </p>
          </div>
          <div className="programs-grid">
            {PROGRAMS.map(p => (
              <div className="program-card" key={p.slug}>
                <div className="program-card-img">
                  <img src={p.img} alt={p.name} style={{ objectPosition: p.imgPosition }} />
                </div>
                <div className="program-card-body">
                  <div className="emoji">{p.icon}</div>
                  <h3>{p.name}</h3>
                  <span className="age-badge">{p.age}</span>
                  <p>{p.summary}</p>
                  <Link to={`/programs#${p.slug}`} className="learn-more">
                    Learn more →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="section section-alt">
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px', marginBottom: '8px' }}>
            <div>
              <p className="section-label">Gallery</p>
              <h2 className="section-title">Play, Explore, Discover</h2>
            </div>
            <Link to="/gallery" className="btn btn-outline">View All Photos</Link>
          </div>
          <div className="gallery-bento">
            {galleryPreview.map(src => (
              <img key={src} src={src} alt="" loading="lazy" />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-banner">
        <div className="container">
          <h2>Start Their Journey</h2>
          <p>
            We're getting ready to welcome our first families. Join our waitlist
            and we'll be in touch as spaces become available.
          </p>
          <div className="cta-actions">
            <Link to="/waitlist" className="btn btn-white">
              Join our Waitlist
            </Link>
            <Link to="/contact" className="btn btn-outline-white">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
