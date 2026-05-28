"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { MapPin, Phone, Mail, Clock } from "lucide-react"

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    date: "",
    time: "",
    guests: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Demo - no actual submission
    alert("Demo: Ihre Reservierungsanfrage wurde gesendet!")
  }

  return (
    <section id="kontakt" className="py-20 sm:py-28 bg-[#FAF4EA]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span
            className="text-[#B7791F] text-sm font-medium tracking-widest uppercase"
            style={{ fontFamily: 'Lato, sans-serif' }}
          >
            Reservierung
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2B1B12] mt-3 mb-4">
            Tisch reservieren
          </h2>
          <p
            className="text-[#6F5F53] max-w-2xl mx-auto text-lg"
            style={{ fontFamily: 'Lato, sans-serif' }}
          >
            Wir freuen uns auf Ihren Besuch! Reservieren Sie bequem online oder rufen Sie uns an.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Info */}
          <div>
            <h3 className="font-serif text-2xl font-bold text-[#2B1B12] mb-8">
              Kontakt & Anfahrt
            </h3>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#B7791F]/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-[#B7791F]" />
                </div>
                <div>
                  <h4 className="font-serif font-semibold text-[#2B1B12]">Adresse</h4>
                  <p className="text-[#6F5F53] mt-1" style={{ fontFamily: 'Lato, sans-serif' }}>
                    Musterstraße 12<br />
                    97070 Würzburg
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#B7791F]/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-[#B7791F]" />
                </div>
                <div>
                  <h4 className="font-serif font-semibold text-[#2B1B12]">Telefon</h4>
                  <p className="text-[#6F5F53] mt-1" style={{ fontFamily: 'Lato, sans-serif' }}>
                    +49 (0) 931 / 123 456 78
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#B7791F]/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-[#B7791F]" />
                </div>
                <div>
                  <h4 className="font-serif font-semibold text-[#2B1B12]">E-Mail</h4>
                  <p className="text-[#6F5F53] mt-1" style={{ fontFamily: 'Lato, sans-serif' }}>
                    info@cafe-mainblick.de
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#B7791F]/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-[#B7791F]" />
                </div>
                <div>
                  <h4 className="font-serif font-semibold text-[#2B1B12]">Öffnungszeiten</h4>
                  <div className="text-[#6F5F53] mt-1 space-y-1" style={{ fontFamily: 'Lato, sans-serif' }}>
                    <p>Di - Fr: 8:00 - 20:00 Uhr</p>
                    <p>Sa - So: 9:00 - 20:00 Uhr</p>
                    <p>Montag: Ruhetag</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Reservation Form */}
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h3 className="font-serif text-2xl font-bold text-[#2B1B12] mb-6">
              Reservierungsformular
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-[#2B1B12] mb-1.5"
                    style={{ fontFamily: 'Lato, sans-serif' }}
                  >
                    Name *
                  </label>
                  <Input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="border-[#E5D6C8] focus:border-[#B7791F] focus:ring-[#B7791F]"
                    placeholder="Max Mustermann"
                  />
                </div>
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-[#2B1B12] mb-1.5"
                    style={{ fontFamily: 'Lato, sans-serif' }}
                  >
                    Telefon *
                  </label>
                  <Input
                    id="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="border-[#E5D6C8] focus:border-[#B7791F] focus:ring-[#B7791F]"
                    placeholder="+49 123 456789"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-[#2B1B12] mb-1.5"
                  style={{ fontFamily: 'Lato, sans-serif' }}
                >
                  E-Mail *
                </label>
                <Input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="border-[#E5D6C8] focus:border-[#B7791F] focus:ring-[#B7791F]"
                  placeholder="ihre@email.de"
                />
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="date"
                    className="block text-sm font-medium text-[#2B1B12] mb-1.5"
                    style={{ fontFamily: 'Lato, sans-serif' }}
                  >
                    Datum *
                  </label>
                  <Input
                    id="date"
                    type="date"
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="border-[#E5D6C8] focus:border-[#B7791F] focus:ring-[#B7791F]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="time"
                    className="block text-sm font-medium text-[#2B1B12] mb-1.5"
                    style={{ fontFamily: 'Lato, sans-serif' }}
                  >
                    Uhrzeit *
                  </label>
                  <Input
                    id="time"
                    type="time"
                    required
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="border-[#E5D6C8] focus:border-[#B7791F] focus:ring-[#B7791F]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="guests"
                    className="block text-sm font-medium text-[#2B1B12] mb-1.5"
                    style={{ fontFamily: 'Lato, sans-serif' }}
                  >
                    Personen *
                  </label>
                  <Input
                    id="guests"
                    type="number"
                    min="1"
                    max="20"
                    required
                    value={formData.guests}
                    onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                    className="border-[#E5D6C8] focus:border-[#B7791F] focus:ring-[#B7791F]"
                    placeholder="2"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-[#2B1B12] mb-1.5"
                  style={{ fontFamily: 'Lato, sans-serif' }}
                >
                  Nachricht (optional)
                </label>
                <Textarea
                  id="message"
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="border-[#E5D6C8] focus:border-[#B7791F] focus:ring-[#B7791F] resize-none"
                  placeholder="Besondere Wünsche oder Anmerkungen..."
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-[#B7791F] hover:bg-[#96631A] text-white py-6 rounded-full font-medium text-lg transition-all hover:shadow-lg"
                style={{ fontFamily: 'Lato, sans-serif' }}
              >
                Reservierung anfragen
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
