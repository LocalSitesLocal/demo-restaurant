import Image from "next/image"

const images = [
  { src: "/images/interior.png", alt: "Gemütliches Interieur" },
  { src: "/images/terrace.png", alt: "Sonnige Terrasse" },
  { src: "/images/coffee-cake.png", alt: "Kaffee & Kuchen" },
  { src: "/images/breakfast.png", alt: "Frühstück" },
]

export function Atmosphere() {
  return (
    <section id="atmosphaere" className="py-20 sm:py-28 bg-[#E9D8C3]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <div>
            <span
              className="text-[#B7791F] text-sm font-medium tracking-widest uppercase"
              style={{ fontFamily: 'Lato, sans-serif' }}
            >
              Unser Ambiente
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2B1B12] mt-3 mb-6 leading-tight">
              Wo Gemütlichkeit auf Genuss trifft
            </h2>
            <p
              className="text-[#6F5F53] text-lg leading-relaxed mb-6"
              style={{ fontFamily: 'Lato, sans-serif' }}
            >
              Im Café Mainblick verbinden wir modernes Design mit fränkischer Gemütlichkeit.
              Ob im hellen Innenraum mit Blick auf den Main oder auf unserer sonnigen Terrasse
              – bei uns finden Sie den perfekten Ort für entspannte Stunden.
            </p>
            <p
              className="text-[#6F5F53] text-lg leading-relaxed"
              style={{ fontFamily: 'Lato, sans-serif' }}
            >
              Genießen Sie den Blick auf die Altstadt, während Sie unseren hausgemachten
              Kuchen probieren oder sich bei einem ausgiebigen Frühstück verwöhnen lassen.
            </p>
          </div>

          {/* Image Grid */}
          <div className="grid grid-cols-2 gap-4">
            {images.map((image, idx) => (
              <div
                key={image.src}
                className={`relative overflow-hidden rounded-2xl shadow-lg ${
                  idx === 0 ? "row-span-2 h-full min-h-[300px]" : "h-[180px] sm:h-[200px]"
                } group`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-[#2B1B12]/0 group-hover:bg-[#2B1B12]/20 transition-colors duration-300" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
