import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'

const foundations = [
  { icon: '🏡', title: 'Belonging', desc: 'Creating a sense of connection, community, and inclusion where every child feels valued and welcomed.' },
  { icon: '💛', title: 'Well-Being', desc: 'Supporting children’s physical and emotional health, confidence, self-awareness, and ability to develop self-regulation.' },
  { icon: '🔍', title: 'Engagement', desc: 'Encouraging children to become deeply involved in play, exploration, inquiry, problem-solving, and discovery.' },
  { icon: '🎨', title: 'Expression', desc: 'Providing opportunities for children to communicate their ideas, feelings, creativity, and understanding in many different ways.' },
]

const pillars = [
  {
    title: 'The Environment as a Place for Learning',
    body: [
      'We believe the learning environment plays an important role in children’s development. Our classrooms and outdoor spaces are thoughtfully arranged to encourage independence, exploration, creativity, collaboration, and discovery.',
      'Children are provided with materials that can be used in many different ways, allowing them to experiment, investigate, and develop their own ideas. We view the environment as an important part of the learning experience and, as described in our pedagogical approach, as a “third teacher.”',
    ],
  },
  {
    title: 'Educators as Co-Learners',
    body: [
      'Our educators are partners in children’s learning. Rather than simply providing answers, educators encourage children to think, wonder, investigate, and find solutions. They ask meaningful questions, introduce new possibilities, provide appropriate challenges, and learn alongside the children.',
      'When children develop an interest in a particular topic, educators may build on that interest through inquiry, investigation, projects, and hands-on experiences. This allows learning to develop naturally from the children’s own curiosity and questions.',
    ],
  },
  {
    title: 'Families as Partners',
    body: [
      'We believe strong relationships with families are an important part of supporting children’s development and well-being. Families bring valuable knowledge about their children, and we welcome their ideas, experiences, cultures, traditions, and perspectives.',
      'We maintain open communication with families and work together to support each child’s individual needs and interests. Our goal is for families to feel that The Nestery is a welcoming extension of home, a place where their child is known, respected, valued, and supported.',
    ],
  },
  {
    title: 'Making Learning Visible',
    body: [
      'Our educators observe and document children’s learning to better understand their interests, development, and experiences. Documentation allows educators to reflect on what children are learning and consider meaningful ways to extend that learning.',
      'Children’s ideas and experiences may be reflected through photographs, artwork, conversations, projects, displays, and other forms of documentation. This process helps make children’s learning visible and allows them to revisit and build upon their experiences.',
    ],
  },
]

const resources = [
  'How Does Learning Happen? Ontario’s Pedagogy for the Early Years',
  'Ontario Early Years Framework',
  'Think, Feel, Act: Lessons from Research about Young Children',
  'Early Learning for Every Child Today (ELECT)',
]

const educatorsStrive = [
  'Build warm and trusting relationships with children.',
  'Listen to children’s ideas and perspectives.',
  'Encourage curiosity and exploration.',
  'Support children’s independence.',
  'Create inclusive and engaging learning environments.',
  'Respond thoughtfully to children’s individual needs.',
  'Encourage positive relationships between children.',
  'Support emotional development and self-regulation.',
  'Reflect on their practice and continue learning professionally.',
  'Partner with families to support each child’s development.',
]

export default function About() {
  return (
    <>
      <PageHero
        label="Who We Are"
        title="Our Philosophy & Program"
        subtitle="We believe every child is capable, curious, competent, and full of potential."
      />

      <section className="section">
        <div className="container">
          <div className="about-intro-grid">
            <div className="about-intro-image">
              <img src="/images/colouring.webp" alt="Child colouring in a picture book" />
            </div>
            <div>
              <p className="section-label">Our Philosophy</p>
              <h2 className="section-title">Every Child Is Unique</h2>
              <p className="section-subtitle" style={{ marginBottom: '16px' }}>
                At The Nestery Child Care Centre, we believe every child is capable,
                curious, competent, and full of potential. We recognize that each child
                is unique and brings their own personality, interests, experiences,
                culture, strengths, and way of learning.
              </p>
              <p className="section-subtitle" style={{ marginBottom: '16px' }}>
                Our philosophy is rooted in play-based, child-centred, and emergent
                learning. We believe children learn best when they are actively involved
                in meaningful experiences, surrounded by responsive relationships, and
                given opportunities to explore, question, create, and discover.
              </p>
              <p className="section-subtitle">
                Our educators take the time to observe, listen, and learn alongside
                children. By paying close attention to children’s interests, questions,
                and emerging abilities, educators are able to create meaningful learning
                opportunities and extend children’s thinking through intentional
                interactions, materials, conversations, and experiences.
              </p>
            </div>
          </div>

          <div className="two-col-text">
            <div>
              <h3>Learning Through Play &amp; Inquiry</h3>
              <p>
                At The Nestery, we understand that learning happens throughout the entire
                day, not only during planned activities.
              </p>
              <p>
                Children learn when they build, create, investigate, pretend, move, ask
                questions, solve problems, explore nature, interact with friends, and make
                connections with the world around them.
              </p>
              <p>
                We provide a balance of child-initiated exploration and intentional
                educator-supported learning. Children are encouraged to make choices,
                follow their curiosity, express their ideas, and develop their own
                understanding, while educators thoughtfully guide and extend their
                learning.
              </p>
              <p>
                Our educators use open-ended materials, sensory experiences, loose parts,
                creative arts, books, music, movement, nature, and hands-on experiences to
                encourage exploration and discovery.
              </p>
            </div>
            <div>
              <h3>Our View of the Child</h3>
              <p>We see children as active participants in their own learning.</p>
              <p>
                Children are capable of expressing ideas, making choices, building
                relationships, solving problems, and contributing to their learning
                environment. We encourage children to develop confidence and independence
                while providing the support and guidance they need at each stage of
                development.
              </p>
              <p>
                We also recognize that children learn at their own pace. Our educators
                adapt experiences and environments to support individual interests,
                abilities, needs, and developmental stages.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Four Foundations */}
      <section className="section section-warm">
        <div className="container">
          <div className="narrow-center">
            <p className="section-label">How Does Learning Happen?</p>
            <h2 className="section-title">The Four Foundations of Learning</h2>
            <p className="section-subtitle">
              Our program is inspired by the four foundations outlined in How Does
              Learning Happen? Ontario’s Pedagogy for the Early Years.
            </p>
          </div>
          <div className="values-grid four">
            {foundations.map(f => (
              <div className="value-card" key={f.title}>
                <div className="icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
          <p className="section-subtitle narrow-center" style={{ marginTop: '32px' }}>
            These foundations guide the relationships we build, the environments we
            create, and the experiences we provide for children.
          </p>
        </div>
      </section>

      {/* Pillars */}
      <section className="section">
        <div className="container">
          <div className="pillars-grid">
            {pillars.map(p => (
              <div className="pillar" key={p.title}>
                <h3>{p.title}</h3>
                {p.body.map(t => <p key={t}>{t}</p>)}
              </div>
            ))}
          </div>

          <div className="philosophy-banner" style={{ marginTop: '48px', marginBottom: 0 }}>
            <div className="big-icon">🌱</div>
            <div>
              <h3>Our Commitment to Growth</h3>
              <p>
                At The Nestery, we believe quality early learning is an ongoing process.
                Our educators engage in reflection, collaboration, professional learning,
                and continuous improvement to ensure our programs remain responsive to
                the children and families we serve. Our programming is informed by
                Ontario’s early learning resources, including:
              </p>
              <ul className="check-list">
                {resources.map(r => <li key={r}>{r}</li>)}
              </ul>
              <p>
                These resources help guide our approach to children’s learning,
                relationships, environments, development, and well-being.
              </p>
            </div>
          </div>

          <div className="closing-statement">
            <p>
              At The Nestery, we believe children learn best when they feel safe,
              connected, valued, and free to explore.
            </p>
            <p className="closing-emphasis">
              We listen. We observe. We wonder. We explore. We learn together.
            </p>
          </div>
        </div>
      </section>

      {/* Educators */}
      <section className="section section-alt" id="educators">
        <div className="container">
          <div className="about-intro-grid" style={{ marginBottom: 0 }}>
            <div>
              <p className="section-label">Our Educators</p>
              <h2 className="section-title">Caring People. Thoughtful Educators. Meaningful Relationships.</h2>
              <p className="section-subtitle" style={{ marginBottom: '16px' }}>
                The heart of The Nestery Child Care Centre is our team.
              </p>
              <p className="section-subtitle" style={{ marginBottom: '16px' }}>
                Our educators understand that caring for young children is about much
                more than supervising a group. It is about building relationships,
                creating meaningful learning environments, listening to children,
                recognizing their individual needs, and helping them feel confident in
                who they are.
              </p>
              <p className="section-subtitle">
                Our educators take the time to know each child and understand what
                makes them unique.
              </p>
            </div>
            <div className="strive-card">
              <h3>Our Educators Strive To:</h3>
              <ul className="check-list">
                {educatorsStrive.map(s => <li key={s}>{s}</li>)}
              </ul>
              <p>
                We believe children thrive when they are surrounded by caring adults who
                believe in them. At The Nestery, our educators are committed to creating
                those relationships every day.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-banner">
        <div className="container">
          <h2>Come Grow With Us</h2>
          <p>
            We'd love to answer your questions and tell you more about life at
            The Nestery.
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
