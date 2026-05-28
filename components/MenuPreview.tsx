import Image from "next/image"

const menuCategories = [
  {
    title: "Frühstück",
    image: "/images/breakfast.png",
    items: [
      { name: "Mainblick Klassiker", description: "Brötchen, Butter, Marmelade, Käse & Schinken", price: "9,50 €" },
      { name: "Eggs Benedict", description: "Pochierte Eier, Sauce Hollandaise, Räucherlachs", price: "14,90 €" },
      { name: "Veganes Bowl", description: "Avocado, Hummus, frisches Gemüse, Samen", price: "12,50 €" },
    ],
  },
  {
    title: "Mittagessen",
    image: "/images/lunch.png",
    items: [
      { name: "Tagessuppe", description: "Wechselnde Kreationen aus frischen Zutaten", price: "6,90 €" },
      { name: "Mainblick Salat", description: "Blattsalate, Ziegenkäse, Walnüsse, Honig-Dressing", price: "13,90 €" },
      { name: "Schnitzel Wiener Art", description: "Mit Bratkartoffeln und Preiselbeeren", price: "17,90 €" },
    ],
  },
  {
    title: "Kuchen & Gebäck",
    image: "/images/coffee-cake.png",
    items: [
      { name: "Hausgemachter Käsekuchen", description: "Nach Omas Rezept", price: "4,90 €" },
      { name: "Apfelstrudel", description: "Mit Vanilleeis und Sahne", price: "6,50 €" },
      { name: "Schwarzwälder Kirschtorte", description: "Klassiker des Hauses", price: "5,50 €" },
    ],
  },
  {
    title: "Getränke",
    image: "/images/gallery-6.png",
    items: [
      { name: "Cappuccino", description: "Mit cremigem Milchschaum", price: "3,90 €" },
      { name: "Hausgemachte Limonade", description: "Zitrone oder Holunderblüte", price: "4,50 €" },
      { name: "Fränkischer Wein", description: "0,2l Silvaner oder Bacchus", price: "5,90 €" },
    ],
  },
]

export function MenuPreview() {
  return (
    <section id="speisekarte" className="py-20 sm:py-28 bg-[#FAF4EA]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span
            className="text-[#B7791F] text-sm font-medium tracking-widest uppercase"
            style={{ fontFamily: 'Lato, sans-serif' }}
          >
            Unsere Karte
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2B1B12] mt-3 mb-4">
            Speisekarte
          </h2>
          <p
            className="text-[#6F5F53] max-w-2xl mx-auto text-lg"
            style={{ fontFamily: 'Lato, sans-serif' }}
          >
            Entdecken Sie unsere hausgemachten Spezialitäten aus regionalen Zutaten.
          </p>
        </div>

        {/* Menu Cards Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {menuCategories.map((category) => (
            <div
              key={category.title}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all group"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={category.image}
                  alt={category.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2B1B12]/60 to-transparent" />
                <h3 className="absolute bottom-4 left-6 font-serif text-2xl font-bold text-white">
                  {category.title}
                </h3>
              </div>

              {/* Menu Items */}
              <div className="p-6">
                {category.items.map((item, idx) => (
                  <div
                    key={item.name}
                    className={`flex justify-between items-start py-4 ${
                      idx !== category.items.length - 1 ? "border-b border-[#E5D6C8]" : ""
                    }`}
                  >
                    <div className="flex-1 pr-4">
                      <h4 className="font-serif font-semibold text-[#2B1B12]">
                        {item.name}
                      </h4>
                      <p
                        className="text-sm text-[#6F5F53] mt-1"
                        style={{ fontFamily: 'Lato, sans-serif' }}
                      >
                        {item.description}
                      </p>
                    </div>
                    <span
                      className="text-[#B7791F] font-semibold whitespace-nowrap"
                      style={{ fontFamily: 'Lato, sans-serif' }}
                    >
                      {item.price}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
