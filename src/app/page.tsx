import Hero from './components/Hero'
import MarqueeStrip from './components/MarqueeStrip'
import Services from './components/Services'
import About from './components/About'
import ProductsSection from './components/ProductsSection'
import BookingStrip from './components/BookingStrip'
import Contact from './components/Contact'

export default function HomePage() {
  return (
    <>
      <Hero />
      <MarqueeStrip />
      <Services />
      <About />
      <ProductsSection />
      <BookingStrip />
      <Contact />
    </>
  )
}
