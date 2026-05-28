import Image from "next/image"

const galleryImages = [
  { src: "/images/gallery-1.png", alt: "Apfelstrudel" },
  { src: "/images/gallery-2.png", alt: "Frischer Salat" },
  { src: "/images/gallery-3.png", alt: "Eggs Benedict" },
  { src: "/images/gallery-4.png", alt: "Abendstimmung" },
  { src: "/images/gallery-5.png", alt: "Frisches Brot" },
  { src: "/images/gallery-6.png", alt: "Latte Art" },
]

export function Gallery() {
  return (
    <section id="galerie" className="py-20 sm:py-28 bg-[#FAF4EA]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span
            className="text-[#B7791F] text-sm font-medium tracking-widest uppercase"
            style={{ fontFamily: 'Lato, sans-serif' }}
          >
            Impressionen
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2B1B12] mt-3 mb-4">
            Galerie
          </h2>
          <p
            className="text-[#6F5F53] max-w-2xl mx-auto text-lg"
            style={{ fontFamily: 'Lato, sans-serif' }}
          >
            Ein Blick auf unsere Köstlichkeiten und Räumlichkeiten
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6">
          {galleryImages.map((image, idx) => (
            <div
              key={image.src}
              className={`relative overflow-hidden rounded-2xl shadow-md group cursor-pointer ${
                idx === 0 ? "md:row-span-2 h-[250px] md:h-full" : "h-[200px] md:h-[240px]"
              }`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2B1B12]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <span
                className="absolute bottom-4 left-4 text-white font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ fontFamily: 'Lato, sans-serif' }}
              >
                {image.alt}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
