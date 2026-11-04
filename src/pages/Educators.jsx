import PageHero from '../components/PageHero'
import { SITE } from '../site'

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

const careerPhotos = [
  '/images/treasure-hunt.jpg',
  '/images/girl-clapping.jpg',
  '/images/boy-play-kitchen.jpg',
  '/images/girl-xylophone.jpg',
  '/images/boy-shape-sorter.jpg',
]

export default function Educators() {
  return (
    <>
      <PageHero
        label="Our Team"
        title="Our Educators"
        subtitle="Caring people, thoughtful educators, and meaningful relationships."
      />

      <section className="section">
        <div className="container">
          <div className="about-intro-grid">
            <div className="about-intro-image">
              <img src="/images/classroom-circle.webp" alt="Educator playing a game with preschool children on a classroom rug" />
            </div>
            <div>
              <p className="section-label">Our Educators</p>
              <h2 className="section-title">A Dedicated, Qualified Team</h2>
              <p className="section-subtitle" style={{ marginBottom: '16px' }}>
                At The Nestery Child Care Centre, each classroom is staffed by dedicated
                Registered Early Childhood Educators (RECEs) and Early Childhood
                Assistants (ECAs). Our team members are trained in First Aid and CPR and
                maintain the required clear criminal reference checks, helping us provide
                a safe, nurturing, and supportive environment for every child.
              </p>
              <p className="section-subtitle">
                Our experienced educators understand the importance of building warm,
                trusting relationships with children. They recognize that every child is
                unique, with individual interests, strengths, abilities, and developmental
                needs. Through encouragement, thoughtful guidance, and meaningful
                interactions, our educators inspire curiosity, stimulate imagination, and
                support each child's growth, independence, and love of learning.
              </p>
            </div>
          </div>

          <div className="two-col-text">
            <div>
              <h3>A Passionate Team</h3>
              <p>
                We are a passionate and dedicated team committed to providing
                high-quality early learning experiences. Our educators create engaging
                opportunities for children to explore, ask questions, solve problems,
                develop friendships, and discover the world around them. Through our
                play-based, child-centred, and emergent approach, we nurture each
                child's social, emotional, physical, and cognitive development while
                building the confidence and foundational skills needed for a successful
                transition to school.
              </p>
            </div>
            <div>
              <h3>Inclusion &amp; Belonging</h3>
              <p>
                Our diverse team values inclusion, cultural awareness, and the unique
                backgrounds and experiences that each family brings to our community.
                We strive to create an environment where every child feels safe,
                valued, respected, and a true sense of belonging.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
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

      <section className="section">
        <div className="container">
          <div className="prose-split">
            <div>
              <p className="section-label">Quality Care</p>
              <h2 className="section-title">Our Commitment to Quality</h2>
            </div>
            <div className="prose">
              <p>
                At The Nestery Child Care Centre, we are committed to continuous
                improvement and providing meaningful, high-quality early learning
                experiences. Our educators reflect on their practices, collaborate as a
                team, and use ongoing observation and planning to strengthen our programs
                and support children's learning and development.
              </p>
              <p>
                We are guided by Ontario's How Does Learning Happen? Ontario's Pedagogy
                for the Early Years and other relevant early learning frameworks and
                quality improvement practices. We are committed to meeting all applicable
                licensing requirements and continually enhancing the quality of care and
                education we provide to children and families.
              </p>
            </div>
          </div>

          <div className="philosophy-banner" style={{ marginBottom: 0 }}>
            <div className="big-icon">⭐</div>
            <div>
              <h3>Assessment for Quality Improvement (AQI)</h3>
              <p>
                The Nestery Child Care Centre is committed to maintaining high standards
                of early childhood education through the City of Toronto’s Assessment for
                Quality Improvement (AQI), a framework designed to support quality care
                and continuous improvement in eligible child care programs.
              </p>
              <p>
                The AQI evaluates key aspects of a child care program, including
                programming, learning environments, and educator-child interactions. It
                supports educators in reflecting on their practices, identifying
                opportunities for growth, and creating engaging, developmentally
                appropriate learning experiences that meet the needs and interests of
                each child.
              </p>
              <p>
                For centres participating in the City’s quality assessment process,
                quality ratings are made available to families through the City of
                Toronto’s website. Families can use these ratings as an additional
                resource when learning about a child care centre’s program quality.
              </p>
              <p>
                We believe that quality early learning is an ongoing journey. Through
                reflection, collaboration, and a commitment to continuous improvement, we
                strive to provide a safe, inclusive, and enriching environment where
                every child can learn, grow, and thrive.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="careers-banner" id="careers">
        <div className="careers-photos" aria-hidden="true">
          {careerPhotos.map(src => <img key={src} src={src} alt="" loading="lazy" />)}
        </div>
        <div className="container">
          <div className="careers-card">
            <h2>Career Opportunities</h2>
            <p>
              We are always interested in interviewing potential new team members who
              have a passion for Early Childhood Development. Please email your resume
              to <a href={`mailto:${SITE.email}?subject=Career%20Opportunities`}>{SITE.email}</a>.
            </p>
          </div>
        </div>
      </section>

    </>
  )
}
