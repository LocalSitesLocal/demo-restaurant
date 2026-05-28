import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-[#2B1B12] text-white py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block">
              <span className="font-serif text-2xl font-bold">Café Mainblick</span>
            </Link>
            <p
              className="mt-4 text-white/70 text-sm leading-relaxed"
              style={{ fontFamily: 'Lato, sans-serif' }}
            >
              Frühstück, Kaffee, hausgemachte Kuchen und regionale Küche in entspannter
              Atmosphäre mit Blick auf den Main.
            </p>
            {/* Demo Badge */}
            <div className="mt-4 inline-flex items-center px-3 py-1 rounded-full bg-[#B7791F]/20 text-[#B7791F] text-xs font-medium">
              Demo-Projekt / Website-Vorschau
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif font-semibold text-lg mb-4">Navigation</h4>
            <nav className="flex flex-col gap-3">
              <Link
                href="#speisekarte"
                className="text-white/70 hover:text-[#B7791F] transition-colors text-sm"
                style={{ fontFamily: 'Lato, sans-serif' }}
              >
                Speisekarte
              </Link>
              <Link
                href="#atmosphaere"
                className="text-white/70 hover:text-[#B7791F] transition-colors text-sm"
                style={{ fontFamily: 'Lato, sans-serif' }}
              >
                Atmosphäre
              </Link>
              <Link
                href="#events"
                className="text-white/70 hover:text-[#B7791F] transition-colors text-sm"
                style={{ fontFamily: 'Lato, sans-serif' }}
              >
                Events
              </Link>
              <Link
                href="#galerie"
                className="text-white/70 hover:text-[#B7791F] transition-colors text-sm"
                style={{ fontFamily: 'Lato, sans-serif' }}
              >
                Galerie
              </Link>
              <Link
                href="#faq"
                className="text-white/70 hover:text-[#B7791F] transition-colors text-sm"
                style={{ fontFamily: 'Lato, sans-serif' }}
              >
                FAQ
              </Link>
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif font-semibold text-lg mb-4">Kontakt</h4>
            <div className="space-y-3 text-sm text-white/70" style={{ fontFamily: 'Lato, sans-serif' }}>
              <p>Musterstraße 12</p>
              <p>97070 Würzburg</p>
              <p>+49 (0) 931 / 123 456 78</p>
              <p>info@cafe-mainblick.de</p>
            </div>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-serif font-semibold text-lg mb-4">Öffnungszeiten</h4>
            <div className="space-y-3 text-sm text-white/70" style={{ fontFamily: 'Lato, sans-serif' }}>
              <p>Di - Fr: 8:00 - 20:00 Uhr</p>
              <p>Sa - So: 9:00 - 20:00 Uhr</p>
              <p>Montag: Ruhetag</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-white/50 text-sm" style={{ fontFamily: 'Lato, sans-serif' }}>
            © 2024 Café Mainblick. Demo-Website.
          </p>
          <div className="flex gap-6">
            <Link
              href="#"
              className="text-white/50 hover:text-white/80 transition-colors text-sm"
              style={{ fontFamily: 'Lato, sans-serif' }}
            >
              Impressum
            </Link>
            <Link
              href="#"
              className="text-white/50 hover:text-white/80 transition-colors text-sm"
              style={{ fontFamily: 'Lato, sans-serif' }}
            >
              Datenschutz
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
