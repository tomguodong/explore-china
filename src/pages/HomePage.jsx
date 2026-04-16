import Hero from '../components/Hero'
import Services from '../components/Services'
import Products from '../components/Products'
import WhyUs from '../components/WhyUs'
import About from '../components/About'
import CTA from '../components/CTA'
import Contact from '../components/Contact'

function HomePage() {
  return (
    <div className="app">
      <Hero />
      <Services />
      <Products />
      <WhyUs />
      <About />
      <CTA />
      <Contact />
    </div>
  )
}

export default HomePage
