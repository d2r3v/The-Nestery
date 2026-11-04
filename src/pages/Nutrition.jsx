import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'

const quickFacts = [
  { icon: '🍲', title: 'Hot Lunch & Two Snacks', desc: 'A nutritious hot lunch and two healthy snacks are provided every day.' },
  { icon: '👩‍🍳', title: 'Freshly Prepared On-Site', desc: 'All meals are freshly prepared on-site by our kitchen team.' },
  { icon: '🥜', title: 'Peanut- & Nut-Free', desc: 'Our centre is a peanut- and nut-free facility. Food from home is not permitted.' },
  { icon: '📅', title: 'Four-Week Rotating Menu', desc: 'Menus are updated twice a year for the Spring/Summer and Fall/Winter seasons.' },
]

// Left column stacks the shorter boxes so they sit beside the long Food Safety box
const leftSections = [
  {
    title: 'Our Menus',
    body: [
      'Our menus follow a four-week rotation and are updated twice a year to reflect the Spring/Summer and Fall/Winter seasons. All meals are freshly prepared on-site by our kitchen team, offering children a variety of nutritious foods and flavours throughout the year. All our menus are reviewed by a Registered Dietitian to ensure each menu is full of variety, fruits and vegetables, whole grains, sustainable protein and local foods. Our Kitchen Educators are fully qualified and must hold a current Food Handler Certificate.',
      'Current menus are provided to families during registration, are available upon request, and are displayed in the centre’s main floor lobby.',
    ],
  },
  {
    title: 'Positive Mealtime Experiences',
    body: [
      'Mealtimes are an important opportunity for learning, connection, and developing healthy habits. Our educators eat alongside the children whenever possible, modelling positive eating behaviours and creating a welcoming, family-style environment. We encourage children to explore different foods, develop independence, and build a positive relationship with healthy eating.',
    ],
  },
  {
    title: 'Infant Bottle Labelling',
    body: [
      'For the safety of our infants, all bottles brought to the infant room must be clearly labelled with the child’s full name, the date, and the type of milk contained in the bottle, such as breast milk or infant formula. This helps our educators ensure that each infant receives the correct bottle according to their individual feeding needs.',
    ],
  },
]

const rightSections = [
  {
    title: 'Food Safety, Allergies & Dietary Accommodations',
    body: [
      'The health and safety of every child is our priority. Our kitchen staff are required to hold a valid Food Handler Certificate and follow appropriate food preparation, handling, and sanitation practices.',
      'The Nestery Child Care Centre is a peanut- and nut-free facility. To help protect children with food allergies and maintain a safe environment, food from home is not permitted. All meals and snacks are provided by the centre and prepared on-site by our kitchen team.',
      'We make every reasonable effort to accommodate dietary requirements related to medical needs, food allergies, and cultural or religious practices. Families are asked to communicate any allergies, medical dietary requirements, or cultural food needs during registration and whenever their child’s needs change. Our team works with families to determine appropriate accommodations and support each child’s health, safety, and nutritional needs.',
      'Relevant allergies and dietary restrictions are communicated to staff and clearly identified in designated areas to help ensure the safety of all children.',
    ],
  },
]

export default function Nutrition() {
  return (
    <>
      <PageHero
        label="Healthy Eating"
        title="Nutrition"
        subtitle="Healthy eating is an important part of every child’s overall well-being."
      />

      <section className="section">
        <div className="container">
          <div className="about-intro-grid">
            <div className="about-intro-image contain">
              <img src="/images/fruit-veg-heart.png" alt="Fresh fruits and vegetables arranged in a heart shape" />
            </div>
            <div>
              <p className="section-label">Nutrition</p>
              <h2 className="section-title">Nutrition &amp; Healthy Eating</h2>
              <p className="section-subtitle" style={{ marginBottom: '16px' }}>
                Good nutrition is essential for healthy growth and development, and at
                The Nestery Child Care Centre, we believe that healthy eating is an
                important part of every child’s overall well-being. We provide children
                with a nutritious hot lunch and two healthy snacks daily, with all meals
                freshly prepared on-site by our kitchen team.
              </p>
              <p className="section-subtitle">
                Our menus are thoughtfully planned in accordance with Canada’s Food Guide
                and applicable requirements under the Child Care and Early Years Act,
                2014 (CCEYA). We strive to offer a balanced variety of foods, including
                fresh fruits and vegetables, whole grains, and protein-rich options,
                while being mindful of added sugars, sodium, and saturated fats.
              </p>
            </div>
          </div>

          <div className="values-grid four">
            {quickFacts.map(f => (
              <div className="value-card" key={f.title}>
                <div className="icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-warm">
        <div className="container">
          <div className="pillars-grid">
            {[leftSections, rightSections].map((col, i) => (
              <div className="pillar-column" key={i}>
                {col.map(s => (
                  <div className="pillar" key={s.title}>
                    <h3>{s.title}</h3>
                    {s.body.map(t => <p key={t}>{t}</p>)}
                  </div>
                ))}
              </div>
            ))}
          </div>

          <div className="closing-statement">
            <p className="closing-emphasis">
              At The Nestery, we strive to create positive mealtime experiences that
              encourage children to explore new foods, develop healthy eating habits, and
              build a lifelong appreciation for nutritious meals.
            </p>
          </div>
        </div>
      </section>

      <section className="cta-banner">
        <div className="container">
          <h2>Questions About Our Menus?</h2>
          <p>
            We’re happy to talk about allergies, dietary needs, or anything else about
            mealtimes at The Nestery.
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
