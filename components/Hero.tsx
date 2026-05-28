import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-cafe.png"
          alt="Café Mainblick Interieur"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#2B1B12]/60 via-[#2B1B12]/40 to-[#2B1B12]/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight text-balance">
          Genussmomente am Main.
        </h1>
        <p
          className="text-lg sm:text-xl md:text-2xl text-white/90 mb-10 max-w-2xl mx-auto leading-relaxed text-pretty"
          style={{ fontFamily: 'Lato, sans-serif' }}
        >
          Frühstück, Kaffee, hausgemachte Kuchen und regionale Küche in entspannter Atmosphäre.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            asChild
            size="lg"
            className="bg-[#B7791F] hover:bg-[#96631A] text-white px-8 py-6 text-lg rounded-full font-medium transition-all hover:shadow-xl hover:scale-105"
            style={{ fontFamily: 'Lato, sans-serif' }}
          >
            <Link href="#kontakt">Tisch reservieren</Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-2 border-white text-white hover:bg-white hover:text-[#2B1B12] px-8 py-6 text-lg rounded-full font-medium transition-all bg-transparent"
            style={{ fontFamily: 'Lato, sans-serif' }}
          >
            <Link href="#speisekarte">Speisekarte ansehen</Link>
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1.5 h-3 bg-white/70 rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  )
}
