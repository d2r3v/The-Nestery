import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Programs from './pages/Programs'
import Gallery from './pages/Gallery'
import About from './pages/About'
import FAQs from './pages/FAQs'
import Contact from './pages/Contact'
import Waitlist from './pages/Waitlist'
import Educators from './pages/Educators'
import Admissions from './pages/Admissions'
import Nutrition from './pages/Nutrition'
import ParentResources from './pages/ParentResources'
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/programs" element={<Programs />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/about" element={<About />} />
          <Route path="/faqs" element={<FAQs />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/waitlist" element={<Waitlist />} />
          <Route path="/educators" element={<Educators />} />
          <Route path="/admissions" element={<Admissions />} />
          <Route path="/nutrition" element={<Nutrition />} />
          <Route path="/parent-resources" element={<ParentResources />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
