import { Coffee, Croissant, Utensils, Leaf } from "lucide-react"

const highlights = [
  {
    icon: Croissant,
    title: "Frühstück",
    description: "Täglich frisch & vielfältig",
  },
  {
    icon: Coffee,
    title: "Kaffee & Kuchen",
    description: "Hausgemachte Spezialitäten",
  },
  {
    icon: Utensils,
    title: "Mittagessen",
    description: "Wechselnde Tagesgerichte",
  },
  {
    icon: Leaf,
    title: "Regionale Zutaten",
    description: "Frisch aus Mainfranken",
  },
]

export function Highlights() {
  return (
    <section className="py-16 sm:py-20 bg-[#E9D8C3]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {highlights.map((item) => (
            <div
              key={item.title}
              className="flex flex-col items-center text-center p-6 bg-white rounded-2xl shadow-sm hover:shadow-md transition-all hover:-translate-y-1 group"
            >
              <div className="w-14 h-14 rounded-full bg-[#B7791F]/10 flex items-center justify-center mb-4 group-hover:bg-[#B7791F]/20 transition-colors">
                <item.icon className="w-7 h-7 text-[#B7791F]" />
              </div>
              <h3 className="font-serif text-lg font-semibold text-[#2B1B12] mb-1">
                {item.title}
              </h3>
              <p
                className="text-sm text-[#6F5F53]"
                style={{ fontFamily: 'Lato, sans-serif' }}
              >
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
