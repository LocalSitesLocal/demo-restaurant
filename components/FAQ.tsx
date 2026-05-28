"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

const faqs = [
  {
    question: "Was sind Ihre Öffnungszeiten?",
    answer: "Wir haben Dienstag bis Sonntag von 8:00 bis 18:00 Uhr geöffnet. Montags ist Ruhetag. An Feiertagen können die Öffnungszeiten abweichen.",
  },
  {
    question: "Kann ich einen Tisch reservieren?",
    answer: "Ja, Reservierungen nehmen wir gerne telefonisch oder über unser Kontaktformular entgegen. Für größere Gruppen ab 8 Personen bitten wir um Voranmeldung.",
  },
  {
    question: "Bieten Sie auch vegane und vegetarische Optionen an?",
    answer: "Selbstverständlich! Unsere Karte bietet eine Auswahl an vegetarischen und veganen Gerichten. Sprechen Sie uns gerne an, wir beraten Sie zu unseren Optionen.",
  },
  {
    question: "Gibt es Parkmöglichkeiten in der Nähe?",
    answer: "In unmittelbarer Nähe befinden sich mehrere öffentliche Parkplätze und ein Parkhaus. Fahrradstellplätze sind direkt vor dem Café verfügbar.",
  },
  {
    question: "Können Sie Gruppen und Feiern ausrichten?",
    answer: "Ja, wir bieten Räumlichkeiten für private Feiern und Gruppenevents. Kontaktieren Sie uns für individuelle Arrangements und Menüvorschläge.",
  },
  {
    question: "Bieten Sie auch Speisen zum Mitnehmen an?",
    answer: "Ja, alle unsere Speisen und Kuchen können auch mitgenommen werden. Wir verwenden umweltfreundliche Verpackungen.",
  },
]

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="py-20 sm:py-28 bg-[#E9D8C3]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span
            className="text-[#B7791F] text-sm font-medium tracking-widest uppercase"
            style={{ fontFamily: 'Lato, sans-serif' }}
          >
            Häufige Fragen
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2B1B12] mt-3 mb-4">
            FAQ
          </h2>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl overflow-hidden shadow-sm"
            >
              <button
                className="w-full flex items-center justify-between p-6 text-left hover:bg-[#FAF4EA]/50 transition-colors"
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                aria-expanded={openIndex === idx}
              >
                <h3 className="font-serif font-semibold text-[#2B1B12] pr-4">
                  {faq.question}
                </h3>
                <ChevronDown
                  className={`w-5 h-5 text-[#B7791F] flex-shrink-0 transition-transform duration-300 ${
                    openIndex === idx ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === idx ? "max-h-[500px]" : "max-h-0"
                }`}
              >
                <p
                  className="px-6 pb-6 text-[#6F5F53] leading-relaxed"
                  style={{ fontFamily: 'Lato, sans-serif' }}
                >
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
