import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'

const groups = [
  {
    title: 'Health & Development',
    icon: '🩺',
    links: [
      ['Caring for Kids', 'https://caringforkids.cps.ca/', 'Health information for parents from the Canadian Paediatric Society.'],
      ['About Kids Health', 'https://www.aboutkidshealth.ca/', 'Child health information from SickKids.'],
      ['Look See Developmental Checklists', 'https://lookseechecklist.com/Default', 'Simple checklists to follow your child’s development.'],
      ['Speech & Language', 'https://www.toronto.ca/community-people/children-parenting/pregnancy-and-parenting/parenting/speech-language-vision-hearing/speech-and-language/', 'City of Toronto preschool speech and language services.'],
      ['Toronto Dental & Oral Health Services', 'https://www.toronto.ca/community-people/health-wellness-care/health-programs-advice/dental-and-oral-health-services/', 'Dental programs and oral health advice for children.'],
      ['CANImmunize App', 'https://www.canimmunize.ca/en/home', 'Keep track of your family’s immunization records.'],
    ],
  },
  {
    title: 'Support & Special Needs',
    icon: '🤝',
    links: [
      ['Holland Bloorview Kids Rehabilitation Hospital', 'https://hollandbloorview.ca/', 'Online family resource centre.'],
      ['Autism Canada', 'https://autismcanada.org/', 'Information and support for families.'],
      ['Food Allergy Canada', 'https://foodallergycanada.ca/', 'Newly diagnosed support centre and allergy resources.'],
      ['Strides Toronto', 'https://stridestoronto.ca/', 'Child, youth, and family mental health services.'],
    ],
  },
  {
    title: 'Child Care & Education',
    icon: '🏫',
    links: [
      ['Toronto Children’s Services', 'https://www.toronto.ca/community-people/employment-social-support/child-family-support/child-care-support/', 'Child care fee subsidy and support for families.'],
      ['Ministry of Education', 'https://www.ontario.ca/page/ministry-education', 'Ontario early years and education information.'],
      ['Canada’s Food Guide', 'https://food-guide.canada.ca/en/', 'Healthy eating guidance for the whole family.'],
    ],
  },
  {
    title: 'Family & Community',
    icon: '📚',
    links: [
      ['Toronto Public Library', 'https://www.torontopubliclibrary.ca/', 'Books, story times, and programs for young children.'],
      ['Today’s Parent', 'https://www.todaysparent.com/', 'Parenting articles and advice.'],
      ['Kids Safety Tips', 'https://www.safekids.org/safetytips', 'Safety tips from Safe Kids Worldwide.'],
    ],
  },
]

export default function ParentResources() {
  return (
    <>
      <PageHero
        label="For Families"
        title="Parent Resources"
        subtitle="Helpful links for families in Toronto and across Ontario."
      />

      <section className="section">
        <div className="container">
          <div className="resource-groups">
            {groups.map(g => (
              <div className="resource-group" key={g.title}>
                <h2><span>{g.icon}</span> {g.title}</h2>
                <ul>
                  {g.links.map(([name, url, desc]) => (
                    <li key={url}>
                      <a href={url} target="_blank" rel="noopener noreferrer">{name} ↗</a>
                      <span>{desc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-banner">
        <div className="container">
          <h2>Have a Question?</h2>
          <p>
            Our team is happy to help families find the support and information they
            need.
          </p>
          <div className="cta-actions">
            <Link to="/contact" className="btn btn-white">
              Contact Us
            </Link>
            <Link to="/faqs" className="btn btn-outline-white">
              Read our FAQs
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
