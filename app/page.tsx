import { Header } from "@/components/Header"
import { Hero } from "@/components/Hero"
import { Highlights } from "@/components/Highlights"
import { MenuPreview } from "@/components/MenuPreview"
import { Atmosphere } from "@/components/Atmosphere"
import { WhyVisit } from "@/components/WhyVisit"
import { Events } from "@/components/Events"
import { Gallery } from "@/components/Gallery"
import { FAQ } from "@/components/FAQ"
import { Contact } from "@/components/Contact"
import { Footer } from "@/components/Footer"

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Highlights />
      <MenuPreview />
      <Atmosphere />
      <WhyVisit />
      <Events />
      <Gallery />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  )
}
