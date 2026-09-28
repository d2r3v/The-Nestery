const WAVE = 'M 0,65 C 30,8 90,8 120,65 C 150,8 210,8 240,65 C 270,8 330,8 360,65 C 390,8 450,8 480,65 C 510,8 570,8 600,65 C 630,8 690,8 720,65 C 750,8 810,8 840,65 C 870,8 930,8 960,65 C 990,8 1050,8 1080,65 C 1110,8 1170,8 1200,65 C 1230,8 1290,8 1320,65 C 1350,8 1410,8 1440,65 L 1440,65 L 0,65 Z'

export default function PageHero({ label, title, subtitle }) {
  return (
    <section className="page-hero">
      <div className="container">
        {label && <p className="section-label">{label}</p>}
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
      <div className="page-hero-wave">
        <svg viewBox="0 0 1440 65" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <path d={WAVE} fill="white" />
        </svg>
      </div>
    </section>
  )
}
