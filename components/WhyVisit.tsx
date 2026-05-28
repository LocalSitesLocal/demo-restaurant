import { Sparkles, MapPin, Heart, Users, Clock } from "lucide-react"

const reasons = [
  {
    icon: Sparkles,
    title: "Frisch zubereitet",
    description: "Alle Speisen werden täglich frisch und mit Liebe zubereitet.",
  },
  {
    icon: MapPin,
    title: "Regionale Zutaten",
    description: "Wir setzen auf Produkte aus Mainfranken und der Region.",
  },
  {
    icon: Heart,
    title: "Gemütliche Atmosphäre",
    description: "Entspannen Sie in unserem liebevoll gestalteten Ambiente.",
  },
  {
    icon: Users,
    title: "Persönlicher Service",
    description: "Unser Team kümmert sich herzlich um jeden Gast.",
  },
  {
    icon: Clock,
    title: "Zentrale Lage",
    description: "Nur wenige Schritte von der Altstadt und dem Main entfernt.",
  },
]

export function WhyVisit() {
  return (
    <section className="py-20 sm:py-28 bg-[#FAF4EA]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span
            className="text-[#B7791F] text-sm font-medium tracking-widest uppercase"
            style={{ fontFamily: 'Lato, sans-serif' }}
          >
            Warum zu uns?
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2B1B12] mt-3 mb-4">
            Was uns besonders macht
          </h2>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="text-center p-6 group"
            >
              <div className="w-16 h-16 mx-auto rounded-full bg-[#6B7D3A]/10 flex items-center justify-center mb-5 group-hover:bg-[#6B7D3A]/20 transition-colors">
                <reason.icon className="w-8 h-8 text-[#6B7D3A]" />
              </div>
              <h3 className="font-serif text-lg font-semibold text-[#2B1B12] mb-2">
                {reason.title}
              </h3>
              <p
                className="text-sm text-[#6F5F53] leading-relaxed"
                style={{ fontFamily: 'Lato, sans-serif' }}
              >
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
