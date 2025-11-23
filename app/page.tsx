import Header from '@/components/Header'
import HeroSection from '@/components/HeroSection'
import AboutSection from '@/components/AboutSection'
import ProjectSection from '@/components/ProjectSection'
import EventSection from '@/components/EventSection'
import ContactSection from '@/components/ContactSection'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <AboutSection />
      <ProjectSection />
      <EventSection />
      <ContactSection />
      <Footer />
    </main>
  )
}