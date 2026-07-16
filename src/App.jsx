import Nav from './components/Nav'
import ScrollProgress from './components/ScrollProgress'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import RingSequence from './components/RingSequence'
import Collections from './components/Collections'
import Craft from './components/Craft'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <RingSequence />
        <Collections />
        <Craft />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
