import Hero from '@/components/Hero'
import About from '@/components/About'
import Features from '@/components/Features'
import Stats from '@/components/Stats'
import UseCases from '@/components/UseCases'
import Founders from '@/components/Founders'
import CTA from '@/components/CTA'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background to-background/95">
      <Hero />
      <About />
      <Features />
      <Stats />
      <UseCases />
      <Founders />
      <CTA />
    </main>
  )
}
