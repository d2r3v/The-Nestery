import { Link } from 'react-router-dom'

const WAITLIST_URL = 'https://app.himama.com/enrollments/new?account_id=learninggroveacademy'

const WIX = id => `https://static.wixstatic.com/media/${id}~mv2.jpg`

const programs = [
  {
    img: '763cd0_b6e5153a69394119b7fc6ea3bcacbe96',
    emoji: '🧸',
    name: 'Toddler Room',
    age: '18 Months – 2.5 Years',
    desc: 'Designed for curious, energetic little ones ready to explore their world with growing independence through music and hands-on play.',
  },
  {
    img: '763cd0_ccaac371880945d7a858465a5d957104',
    emoji: '🖍️',
    name: 'Preschool Room',
    age: '2.5 – 4 Years',
    desc: 'Where growing minds begin to blossom! Supports the exciting transition from toddlerhood with a focus on literacy and social skills.',
  },
]

const testimonials = [
  {
    text: 'Our toddler can be a bit shy, but the teachers really took the time to get to know him. Now he\'s running around, making friends, and even starting to try new things. The staff\'s calm and caring approach has made a huge difference for our whole family.',
    name: 'Jason & Emily K',
    room: 'Toddler Room Parents',
  },
  {
    text: 'We\'ve tried a few places, but here the preschool teachers actually listen to our daughter and encourage her curiosity without forcing anything. She\'s excited to share what she\'s learned every day. Plus, the management team genuinely cares about the kids and parents.',
    name: 'Amanda R',
    room: 'Preschool Room Parent',
  },
]

const galleryPreview = [
  '763cd0_98746ffaf6f44cbcae6f6bb847b5ed76', // colorful art wall — featured large
  '763cd0_bed06aa783e64381abfd51b75a9645ca',
  '763cd0_d9b3105cac174a48bb9e6d4775d12179',
  '763cd0_050ffff93a554810967a0c57e5d07f4e',
  '763cd0_249e72c869974199932fbac8c808bbb3',
  '763cd0_52999549a22b4f83948c178ce7621328', // crafts — wide bottom
  '763cd0_c48c8fddcd014cb3af5b0b73748af530',
  '763cd0_7967671c06444dea94fcdfae6fbbad8e',
]

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="container">
          <div>
            <div className="hero-badge">
              <span>🌿</span> Early Childhood Education Centre
            </div>
            <h1>
              Play, Learn,<br />
              <span>Grow, Repeat!</span>
            </h1>
            <p>
              Nurturing young minds, one playtime at a time. A warm, enriching
              environment in Maple/Vaughan, ON for children 18 months to 4 years.
            </p>
            <div className="hero-actions">
              <a href={WAITLIST_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                Join our Waitlist
              </a>
              <Link to="/programs" className="btn btn-outline">
                Our Programs
              </Link>
            </div>
          </div>
          <div className="hero-mosaic">
            <div className="hero-mosaic-main">
              <img src={WIX('763cd0_98746ffaf6f44cbcae6f6bb847b5ed76')} alt="Colorful classroom at The Nestery" />
            </div>
            <div className="hero-mosaic-sm">
              <img src={WIX('763cd0_ccaac371880945d7a858465a5d957104')} alt="Outdoor playground" />
            </div>
            <div className="hero-mosaic-sm">
              <img src={WIX('763cd0_52999549a22b4f83948c178ce7621328')} alt="Children doing crafts" />
            </div>
            <div className="hero-mosaic-badge">
              <span>🌟</span> Established 2021
            </div>
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <section className="stats-strip">
        <div className="container">
          <div className="stats-strip-grid">
            <div className="strip-stat">
              <strong>2</strong>
              <span>Programs</span>
            </div>
            <div className="strip-stat">
              <strong>2h+</strong>
              <span>Outdoor Play Daily</span>
            </div>
            <div className="strip-stat">
              <strong>10:1</strong>
              <span>Low Child Ratios</span>
            </div>
            <div className="strip-stat">
              <strong>2021</strong>
              <span>Established</span>
            </div>
          </div>
        </div>
      </section>

      {/* Welcome */}
      <section className="section">
        <div className="container">
          <div className="welcome-grid">
            <div className="welcome-image">
              <img
                src={WIX('763cd0_050ffff93a554810967a0c57e5d07f4e')}
                alt="Classroom at The Nestery"
              />
            </div>
            <div className="welcome-text">
              <p className="section-label">Welcome</p>
              <h2 className="section-title">Welcome to The Nestery</h2>
              <p className="section-subtitle">
                At The Nestery, we provide a warm, enriching environment
                where children from 18 months through 4 years can explore, grow,
                and thrive at their own pace.
              </p>
              <p className="section-subtitle" style={{ marginTop: '16px' }}>
                Our program nurtures each child's natural curiosity through meaningful,
                hands-on experiences that inspire independence, confidence, and a love
                of learning.
              </p>
              <div className="welcome-features">
                <div className="welcome-feature">
                  <div className="feature-icon">🌿</div>
                  <div>
                    <strong>Emergent Play-Based Curriculum</strong>
                    <p>Learning built around children's natural interests and developmental stages.</p>
                  </div>
                </div>
                <div className="welcome-feature">
                  <div className="feature-icon accent">☀️</div>
                  <div>
                    <strong>Minimum 2 Hours Outdoor Play Daily</strong>
                    <p>Fresh air, movement, and discovery, every single day, weather permitting.</p>
                  </div>
                </div>
                <div className="welcome-feature">
                  <div className="feature-icon">🍽️</div>
                  <div>
                    <strong>Home-Style Cooked Meals</strong>
                    <p>Nutritious, freshly prepared meals provided for all children.</p>
                  </div>
                </div>
              </div>
              <div style={{ marginTop: '28px' }}>
                <Link to="/about" className="btn btn-primary">Learn More About Us</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs */}
      <section className="section section-warm">
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '560px', margin: '0 auto' }}>
            <p className="section-label">Our Programs</p>
            <h2 className="section-title">Tailored Learning Experiences</h2>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>
              Combining structure and play for different age groups, each room designed
              to meet children exactly where they are.
            </p>
          </div>
          <div className="programs-grid">
            {programs.map(p => (
              <div className="program-card" key={p.name}>
                <div className="program-card-img">
                  <img src={WIX(p.img)} alt={p.name} />
                </div>
                <div className="program-card-body">
                  <div className="emoji">{p.emoji}</div>
                  <h3>{p.name}</h3>
                  <span className="age-badge">{p.age}</span>
                  <p>{p.desc}</p>
                  <Link to="/programs" className="learn-more">
                    Learn more →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px', marginBottom: '8px' }}>
            <div>
              <p className="section-label">Gallery</p>
              <h2 className="section-title">Life at The Nestery</h2>
            </div>
            <Link to="/gallery" className="btn btn-outline">View All Photos</Link>
          </div>
          <div className="gallery-bento">
            {galleryPreview.map((id, i) => (
              <img
                key={id}
                src={WIX(id)}
                alt={`The Nestery classroom photo ${i + 1}`}
                loading="lazy"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section testimonials-dark">
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '560px', margin: '0 auto' }}>
            <p className="section-label">Families Love Us</p>
            <h2 className="section-title">What Parents Say</h2>
          </div>
          <div className="testimonials-grid">
            {testimonials.map(t => (
              <div className="testimonial-card" key={t.name}>
                <div className="testimonial-stars">★★★★★</div>
                <blockquote>"{t.text}"</blockquote>
                <div className="testimonial-author">
                  <div className="author-avatar">{t.name[0]}</div>
                  <div>
                    <strong>{t.name}</strong>
                    <span>{t.room}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-banner">
        <div className="container">
          <h2>Start Their Journey</h2>
          <p>
            Have questions? Connect with us to learn how we support your child's
            early growth and development.
          </p>
          <div className="cta-actions">
            <a href={WAITLIST_URL} target="_blank" rel="noopener noreferrer" className="btn btn-white">
              Join our Waitlist
            </a>
            <Link to="/contact" className="btn btn-outline-white">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
