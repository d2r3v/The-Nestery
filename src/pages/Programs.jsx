import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import { PROGRAMS } from '../site'

const guidedBy = [
  'How Does Learning Happen? Ontario’s Pedagogy for the Early Years',
  'Ontario Early Years Framework',
  'Think, Feel, Act: Lessons from Research About Young Children',
  'Early Learning for Every Child Today (ELECT)',
  'Assessment for Quality Improvement (AQI)',
]

const details = {
  infant: {
    paragraphs: [
      'Our Infant Program provides a warm, nurturing, and responsive environment where babies are supported as they grow, develop, and discover the world around them.',
      'We understand that every infant develops at their own pace. Our educators focus on building strong, trusting relationships that help each child feel safe, secure, and confident.',
      'Our program responds to each infant’s individual routines, interests, developmental needs, and cues. Educators work in partnership with families to create consistency between home and the childcare environment, supporting children through feeding, sleeping, transitions, and daily routines.',
      'Infants learn through relationships, movement, sensory experiences, communication, and exploration. Our educators provide safe and engaging opportunities for children to reach, grasp, move, explore, communicate, and interact with their environment.',
    ],
    highlights: [
      ['Responsive Care & Relationships', 'Educators develop nurturing relationships with each infant and respond sensitively to their individual cues, needs, emotions, and emerging abilities.'],
      ['Sensory Exploration', 'Infants are provided with developmentally appropriate opportunities to explore through touch, sound, sight, movement, textures, music, and a variety of safe materials.'],
      ['Movement & Physical Development', 'Daily experiences encourage infants to develop strength, coordination, balance, body awareness, and emerging gross and fine motor skills.'],
      ['Communication & Language', 'Educators engage infants through conversations, songs, stories, gestures, sounds, and responsive interactions that encourage early communication and language development.'],
      ['Growing Independence', 'As infants grow, educators encourage participation in age-appropriate routines and experiences, supporting emerging independence and confidence.'],
      ['Safe Exploration', 'Our environment provides opportunities for infants to explore, investigate, and discover while receiving attentive supervision and responsive support.'],
      ['Family Partnerships', 'We value strong relationships with families and encourage ongoing communication about each child’s routines, development, interests, and experiences.'],
      ['Health, Hygiene & Well-Being', 'We prioritize each infant’s health, safety, and comfort through attentive supervision, safe sleep practices, proper hygiene, and clean, welcoming environments. Our educators follow established health and safety procedures to support a healthy and nurturing space for every child.'],
    ],
  },
  toddler: {
    paragraphs: [
      'Our Toddler Program provides a warm, nurturing, and engaging environment where young children are encouraged to explore, discover, and learn through play and hands-on experiences.',
      'During the toddler years, children are developing rapidly and beginning to express their independence, interests, ideas, and emerging sense of self. Our educators build meaningful relationships with each child and create learning experiences that reflect their individual interests, abilities, and developmental needs.',
      'Through a balance of child-led exploration and intentional educator guidance, toddlers are supported as they develop communication, social-emotional, physical, cognitive, and self-help skills.',
    ],
    highlights: [
      ['Hands-On Learning', 'Children participate in meaningful daily experiences including art, sensory exploration, music and movement, outdoor play, stories, and practical routines that support fine and gross motor development.'],
      ['Emergent, Play-Based Exploration', 'Children are encouraged to make choices, investigate their surroundings, experiment with materials, and follow their curiosity. Educators observe children’s interests and use these observations to extend and enrich their learning.'],
      ['Individual Growth & Development', 'Every child develops at their own pace. Educators provide responsive support and appropriate challenges that help children build confidence, independence, and a positive sense of self.'],
      ['Communication & Language', 'Through conversations, songs, stories, group experiences, and everyday interactions, children are encouraged to express themselves, build vocabulary, develop listening skills, and communicate their ideas and needs.'],
      ['Social-Emotional Learning', 'Children develop relationships with educators and peers while learning about emotions, cooperation, empathy, sharing, turn-taking, and positive ways to interact with others.'],
      ['A Nurturing Environment', 'Our classroom environment is designed to help children feel safe, secure, respected, and valued. Consistent routines and responsive educators provide the foundation children need to confidently explore and learn.'],
    ],
  },
  preschool: {
    paragraphs: [
      'Our Preschool Program provides a stimulating and nurturing environment where children are encouraged to become confident, capable, and curious learners.',
      'Through meaningful play, exploration, inquiry, and intentional learning experiences, children are supported in developing the skills and knowledge that form the foundation for future learning.',
      'Educators observe children’s interests and use these observations to create and extend learning opportunities. Children are encouraged to ask questions, solve problems, express their ideas, collaborate with others, and take increasing responsibility for their learning and daily routines.',
    ],
    highlights: [
      ['Emergent, Play-Based Learning', 'Children learn through hands-on experiences that encourage curiosity, creativity, investigation, problem-solving, and discovery. Educators thoughtfully extend children’s learning based on their interests and emerging ideas.'],
      ['Individualized Learning', 'We recognize that every child is unique. Educators support individual strengths, interests, abilities, and developmental stages while providing opportunities for children to learn at their own pace.'],
      ['Early Literacy & Numeracy', 'Everyday experiences introduce children to early reading, writing, mathematical thinking, patterns, numbers, measurement, problem-solving, and communication in meaningful and engaging ways.'],
      ['School Readiness', 'Children develop important skills for their transition to kindergarten, including independence, communication, self-regulation, following routines, problem-solving, cooperation, and confidence in learning.'],
      ['Whole-Child Development', 'Our program supports the development of the whole child, including cognitive, physical, social, emotional, communication, and creative development.'],
      ['Social Learning & Relationships', 'Children have opportunities to build friendships, collaborate, share ideas, practice cooperation, develop empathy, and learn strategies for resolving conflicts in respectful and supportive ways.'],
      ['Independence & Confidence', 'Children are encouraged to make choices, take responsibility for age-appropriate tasks, participate in classroom routines, and develop confidence in their abilities.'],
      ['Creativity & Inquiry', 'Through art, music, movement, sensory experiences, science, nature, construction, dramatic play, and inquiry-based experiences, children are encouraged to express themselves and explore how the world around them works.'],
      ['STEAM Learning & Exploration', 'Children explore science, technology, engineering, arts, and mathematics through hands-on activities and meaningful play. From building structures and experimenting with materials to exploring nature, creating art, and solving problems, children develop curiosity, creativity, critical thinking, and early problem-solving skills.'],
    ],
  },
}

export default function Programs() {
  return (
    <>
      <PageHero
        label="What We Offer"
        title="Our Programs"
        subtitle="Children learn best when they feel safe, valued, connected, and encouraged to explore."
      />

      <section className="section">
        <div className="container">
          <div className="prose-split">
            <div>
              <p className="section-label">Our Approach</p>
              <h2 className="section-title">Emergent, Play-Based, Intentional</h2>
              <img
                className="prose-split-img"
                src="/images/girl-stacking-blocks.png"
                alt="Young girl stacking colourful wooden blocks"
              />
            </div>
            <div className="prose">
              <p>
                At The Nestery Child Care Centre, we believe children learn best when they
                feel safe, valued, connected, and encouraged to explore. Our programs are
                designed around an emergent, play-based approach, complemented by
                intentional teaching and thoughtfully planned learning experiences.
              </p>
              <p>
                We recognize that every child is unique. Our educators take the time to
                observe and understand each child’s interests, strengths, abilities,
                developmental needs, and individual ways of learning. Through ongoing
                observation and documentation, educators use children’s emerging
                interests and ideas to help guide curriculum planning and create
                meaningful learning opportunities.
              </p>
              <p>
                Children are encouraged to make choices, ask questions, investigate,
                experiment, create, and develop their ideas through hands-on experiences.
                Educators extend children’s learning by introducing new concepts, asking
                open-ended questions, providing appropriate challenges, and creating
                opportunities for children to explore their curiosities.
              </p>
              <p>
                Our programs support the whole child, including social-emotional
                well-being, communication and language, physical development, creativity,
                early literacy, mathematics, problem-solving, independence, and cognitive
                development.
              </p>
            </div>
          </div>

          <div className="philosophy-banner">
            <div className="big-icon">🌱</div>
            <div>
              <h3>Our Program Is Guided By</h3>
              <p>
                Our programs are informed by Ontario’s early learning pedagogy and
                supported by the following resources and quality improvement practices:
              </p>
              <ul className="check-list">
                {guidedBy.map(g => <li key={g}>{g}</li>)}
              </ul>
              <p>
                Through the Assessment for Quality Improvement (AQI) process, our team
                reflects on our programs, environments, interactions, and practices. This
                ongoing reflection helps us identify opportunities for growth, strengthen
                our programming, and support continuous quality improvement throughout
                our centre.
              </p>
            </div>
          </div>

          {PROGRAMS.map(p => {
            const d = details[p.slug]
            return (
              <div className="program-detail-card" id={p.slug} key={p.slug}>
                <div className="program-detail-img">
                  <img src={p.img} alt={p.name} style={{ objectPosition: p.imgPosition }} />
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
                    {d.paragraphs.map(t => <p key={t}>{t}</p>)}
                  </div>
                  <div className="program-stats">
                    <div className="program-stat-row">
                      <span className="stat-icon">👶</span>
                      <div>
                        <strong>{p.age}</strong>
                        <span>Age group</span>
                      </div>
                    </div>
                    <div className="program-stat-row">
                      <span className="stat-icon">👩‍🏫</span>
                      <div>
                        <strong>{p.ratio}</strong>
                        <span>Educator-to-child ratio</span>
                      </div>
                    </div>
                    <div className="program-stat-row">
                      <span className="stat-icon">🏠</span>
                      <div>
                        <strong>{p.groupSize}</strong>
                        <span>Maximum group size</span>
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
                        <strong>2 Hours Outdoor Play Daily</strong>
                        <span>1 hour each morning and afternoon, weather permitting</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="program-highlights">
                  <h3>Program Highlights</h3>
                  <div className="highlights-grid">
                    {d.highlights.map(([title, text]) => (
                      <div className="highlight" key={title}>
                        <strong>{title}</strong>
                        <p>{text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )
          })}

          <div className="closing-statement">
            <p className="section-label">A Foundation for Lifelong Learning</p>
            <p>
              At The Nestery Child Care Centre, our goal is to create an environment where
              every child experiences a strong sense of belonging, well-being, engagement,
              and expression.
            </p>
            <p>
              We believe early learning is about more than preparing children for school.
              It is about helping children develop the confidence, curiosity,
              relationships, independence, and skills they need to become capable and
              lifelong learners.
            </p>
            <p>
              From infancy through the preschool years, our educators work in partnership
              with families to support each child’s unique journey. We celebrate
              children’s growth, discoveries, questions, creativity, and accomplishments
              while providing a strong foundation for their continued learning and
              development.
            </p>
            <p className="closing-emphasis">
              At The Nestery Child Care Centre, every child is known, valued, supported,
              and encouraged to grow.
            </p>
          </div>
        </div>
      </section>

      <section className="cta-banner">
        <div className="container">
          <h2>Ready to Join The Nestery?</h2>
          <p>
            Join our waitlist today and we'll reach out as spaces become available
            in your child's room.
          </p>
          <div className="cta-actions">
            <Link to="/waitlist" className="btn btn-white">
              Join our Waitlist
            </Link>
            <Link to="/contact" className="btn btn-outline-white">
              Ask a Question
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
