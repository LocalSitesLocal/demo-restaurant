import Image from "next/image"
import { PartyPopper, Users, Coffee } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const eventTypes = [
  {
    icon: PartyPopper,
    title: "Geburtstage & Feiern",
    description: "Feiern Sie Ihren besonderen Tag in unserem gemütlichen Ambiente.",
  },
  {
    icon: Users,
    title: "Gruppenreservierungen",
    description: "Platz für kleine und größere Gruppen mit separatem Bereich.",
  },
  {
    icon: Coffee,
    title: "Business Frühstück",
    description: "Perfekt für entspannte Meetings oder Team-Events am Morgen.",
  },
]

export function Events() {
  return (
    <section id="events" className="py-20 sm:py-28 bg-[#2B1B12]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative h-[400px] lg:h-[500px] rounded-2xl overflow-hidden order-2 lg:order-1">
            <Image
              src="/images/gallery-4.png"
              alt="Private Veranstaltungen"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2B1B12]/50 to-transparent" />
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <span
              className="text-[#B7791F] text-sm font-medium tracking-widest uppercase"
              style={{ fontFamily: 'Lato, sans-serif' }}
            >
              Events & Feiern
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-3 mb-6 leading-tight">
              Private Veranstaltungen
            </h2>
            <p
              className="text-white/80 text-lg leading-relaxed mb-8"
              style={{ fontFamily: 'Lato, sans-serif' }}
            >
              Ob Geburtstag, Familienfeier oder Business-Meeting – wir bieten den
              perfekten Rahmen für Ihre besonderen Anlässe.
            </p>

            <div className="space-y-6 mb-10">
              {eventTypes.map((event) => (
                <div key={event.title} className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#B7791F]/20 flex items-center justify-center flex-shrink-0">
                    <event.icon className="w-6 h-6 text-[#B7791F]" />
                  </div>
                  <div>
                    <h3 className="font-serif font-semibold text-white text-lg">
                      {event.title}
                    </h3>
                    <p
                      className="text-white/70 text-sm mt-1"
                      style={{ fontFamily: 'Lato, sans-serif' }}
                    >
                      {event.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <Button
              asChild
              size="lg"
              className="bg-[#B7791F] hover:bg-[#96631A] text-white px-8 py-6 rounded-full font-medium transition-all hover:shadow-xl"
              style={{ fontFamily: 'Lato, sans-serif' }}
            >
              <Link href="#kontakt">Anfrage senden</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
