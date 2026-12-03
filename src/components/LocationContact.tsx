import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Navigation,
  Send,
  CheckCircle2,
  MessageCircle,
  QrCode,
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { HOTEL_CONTACT, NEARBY_PLACES } from '../data/hotelData';
import { BrandMark } from './BrandMark';
import { WavePattern } from './WavePattern';

export const LocationContact: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hola Hotel Jaragua, soy ${name} (${email}).\n\n${message}`;
    const url = `https://wa.me/${HOTEL_CONTACT.whatsappDigits}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setSent(true);
  };

  const contactMessageText = `Hola Hotel Jaragua, soy ${name} (${email}).\n\n${message}`;
  const contactMailtoUrl = `mailto:${HOTEL_CONTACT.email}?subject=${encodeURIComponent(
    'Consulta desde el sitio web — Hotel Jaragua',
  )}&body=${encodeURIComponent(contactMessageText)}`;

  const whatsappDirectUrl = `https://wa.me/${HOTEL_CONTACT.whatsappDigits}?text=${encodeURIComponent(
    'Hola Hotel Jaragua, me gustaría recibir información sobre disponibilidad y tarifas.',
  )}`;

  return (
    <section id="ubicacion" className="relative py-24 sm:py-28 bg-[#F9F8F4] overflow-hidden scroll-mt-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-14"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="h-[1px] w-10 bg-[#132A43]" />
            <span className="text-xs font-bold tracking-[0.24em] uppercase text-[#5CACA0]">
              Ubicación & Contacto
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#132A43] leading-[1.1]">
            En el corazón de{' '}
            <span className="font-[var(--font-editorial)] italic font-medium text-[#CD7548]">
              Fracc. Costa de Oro
            </span>
            , Veracruz
          </h2>
          <p className="mt-3 text-base text-[#132A43]/75 leading-relaxed">
            Ubicación privilegiada sobre Avenida Adolfo Ruiz Cortines, conectando playas, centros de
            negocios y los mejores restaurantes de la zona conurbada Veracruz–Boca del Río.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Interactive Map + Nearby Distances */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col gap-6"
          >
            {/* Interactive Map Frame */}
            <div className="relative flex-1 min-h-[360px] rounded-3xl overflow-hidden border border-[#132A43]/12 shadow-xl bg-[#132A43]">
              <iframe
                title="Mapa de ubicación — Hotel Jaragua, Costa de Oro, Boca del Río, Veracruz"
                src="https://maps.google.com/maps?q=Hotel+Jaragua,+Blvd.+Adolfo+Ruiz+Cortines+2000,+Boca+del+R%C3%ADo,+Veracruz&ll=19.1510979,-96.1054234&z=17&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[360px] border-0"
              />
              <a
                href="https://www.google.com/maps/search/?api=1&query=Hotel+Jaragua+19.1510979,-96.1054234"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-4 right-4 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#132A43] hover:bg-[#CD7548] text-[#F2F0E8] text-xs font-bold tracking-wide shadow-lg transition-colors"
              >
                <Navigation className="w-3.5 h-3.5 text-[#5CACA0]" />
                Abrir en Google Maps
              </a>
            </div>

            {/* Nearby Landmarks Grid */}
            <div className="rounded-3xl bg-[#F2F0E8] border border-[#132A43]/10 p-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#132A43]/60 mb-4">
                Conectividad desde Hotel Jaragua
              </p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {NEARBY_PLACES.map((place) => (
                  <div
                    key={place.name}
                    className="rounded-2xl bg-[#F9F8F4] border border-[#132A43]/8 p-3.5 flex flex-col justify-between"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-xs font-bold text-[#132A43] leading-snug">{place.name}</p>
                      <span className="px-2 py-0.5 rounded-full bg-[#5CACA0]/20 text-[#132A43] text-[10px] font-bold shrink-0 tabular-nums">
                        {place.time}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#132A43]/60 mt-1">{place.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Official Contact Details + Direct Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            {/* Contact Info Card — Echoing the Brochure "Manténgase en Contacto" Panel + Live QR */}
            <div className="rounded-3xl bg-[#132A43] text-[#F2F0E8] p-6 sm:p-7 space-y-5 shadow-xl relative overflow-hidden">
              <div className="h-1.5 w-full lambrin-accent absolute top-0 left-0 right-0" />
              <WavePattern
                variant="negative"
                className="absolute -bottom-8 right-0 w-72 h-44 opacity-45"
              />

              <div className="relative z-10 flex items-center justify-between gap-3 pt-1">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#5CACA0]">
                    Atención Directa 24 hrs
                  </p>
                  <h3 className="text-xl font-bold mt-0.5">Manténgase en contacto</h3>
                </div>
                <BrandMark variant="symbol" tone="light" className="w-9 h-9 shrink-0" />
              </div>

              <div className="relative z-10 grid sm:grid-cols-12 gap-5 items-center">
                <div className="sm:col-span-7 space-y-3.5 text-sm">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#5CACA0] mt-0.5 shrink-0" />
                    <div>
                      <p className="font-semibold leading-snug">{HOTEL_CONTACT.addressLine1}</p>
                      <p className="text-xs text-[#F2F0E8]/70">{HOTEL_CONTACT.addressLine2}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Phone className="w-4 h-4 text-[#5CACA0] mt-0.5 shrink-0" />
                    <div className="space-y-0.5">
                      {HOTEL_CONTACT.phones.map((phone) => (
                        <a
                          key={phone}
                          href={`tel:${phone.replace(/\s/g, '')}`}
                          className="block font-semibold hover:text-[#5CACA0] transition-colors"
                        >
                          {phone} <span className="text-[11px] font-normal text-[#F2F0E8]/60">(24 hrs)</span>
                        </a>
                      ))}
                      <a
                        href={`tel:${HOTEL_CONTACT.reservationsPhone.replace(/\s/g, '')}`}
                        className="block text-xs text-[#F2F0E8]/80 hover:text-[#5CACA0] transition-colors pt-0.5"
                      >
                        Reservaciones: <strong className="text-[#F2F0E8]">{HOTEL_CONTACT.reservationsPhone}</strong>
                      </a>
                      <a
                        href={`tel:${HOTEL_CONTACT.restaurantPhone.replace(/\s/g, '')}`}
                        className="block text-xs text-[#F2F0E8]/80 hover:text-[#5CACA0] transition-colors"
                      >
                        Restaurante / Facturas: <strong className="text-[#F2F0E8]">{HOTEL_CONTACT.restaurantPhone}</strong>
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Mail className="w-4 h-4 text-[#5CACA0] mt-0.5 shrink-0" />
                    <a
                      href={`mailto:${HOTEL_CONTACT.email}`}
                      className="font-semibold hover:text-[#5CACA0] transition-colors break-all text-xs sm:text-sm"
                    >
                      {HOTEL_CONTACT.email}
                    </a>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Clock className="w-4 h-4 text-[#CD7548] mt-0.5 shrink-0" />
                    <div className="text-xs text-[#F2F0E8]/80 space-y-0.5">
                      <p>Check-in {HOTEL_CONTACT.checkIn} · Check-out {HOTEL_CONTACT.checkOut}</p>
                      <p>Restaurante: {HOTEL_CONTACT.restaurantHours}</p>
                    </div>
                  </div>
                </div>

                {/* Real Scannable WhatsApp Concierge QR matching Brochure Back Panel */}
                <div className="sm:col-span-5 flex flex-col items-center justify-center rounded-2xl bg-[#F2F0E8] text-[#132A43] p-3.5 shadow-inner border border-[#5CACA0]/30">
                  <QRCodeSVG
                    value={whatsappDirectUrl}
                    size={112}
                    bgColor="#F2F0E8"
                    fgColor="#132A43"
                    level="M"
                  />
                  <span className="mt-2 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#132A43]">
                    <QrCode className="w-3 h-3 text-[#5CACA0]" />
                    Escanea y reserva
                  </span>
                </div>
              </div>

              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="relative z-10 w-full py-3 px-4 rounded-xl bg-[#5CACA0] hover:bg-[#459186] text-[#132A43] font-bold text-xs sm:text-sm tracking-wide flex items-center justify-center gap-2 transition-colors shadow-lg"
              >
                <MessageCircle className="w-4 h-4" />
                Escribir por WhatsApp ahora
              </a>
            </div>

            {/* Quick Direct Message Form */}
            <div className="rounded-3xl bg-[#F2F0E8] border border-[#132A43]/12 p-6 sm:p-7 flex-1 flex flex-col justify-center">
              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-6 space-y-3"
                >
                  <div className="w-12 h-12 rounded-full bg-[#5CACA0]/20 text-[#5CACA0] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h4 className="text-lg font-bold text-[#132A43]">Tu mensaje está listo</h4>
                  <p className="text-xs sm:text-sm text-[#132A43]/75">
                    Gracias, <strong>{name}</strong>. Abrimos WhatsApp con tu mensaje para{' '}
                    <strong>{email}</strong>. Si no se abrió, usa una de estas opciones:
                  </p>
                  <div className="pt-2 flex flex-wrap justify-center gap-2">
                    <a
                      href={`https://wa.me/${HOTEL_CONTACT.whatsappDigits}?text=${encodeURIComponent(
                        contactMessageText,
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#132A43] text-[#F2F0E8] text-xs font-bold"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-[#5CACA0]" />
                      Abrir WhatsApp
                    </a>
                    <a
                      href={contactMailtoUrl}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#132A43]/20 text-xs font-semibold text-[#132A43]"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#5CACA0]" />
                      Enviar por correo
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSent(false);
                        setName('');
                        setEmail('');
                        setMessage('');
                      }}
                      className="px-4 py-2 rounded-full border border-[#132A43]/20 text-xs font-semibold text-[#132A43] cursor-pointer"
                    >
                      Editar mensaje
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-3.5">
                  <div>
                    <h4 className="text-base font-bold text-[#132A43]">Envíanos un mensaje</h4>
                    <p className="text-xs text-[#132A43]/65">
                      Convenios empresariales, grupos o dudas sobre tu estancia.
                    </p>
                  </div>
                  <label htmlFor="contact-name" className="sr-only">
                    Nombre completo
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Tu nombre completo"
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#132A43]/15 text-sm text-[#132A43] focus:outline-none focus:ring-2 focus:ring-[#5CACA0]"
                  />
                  <label htmlFor="contact-email" className="sr-only">
                    Correo electrónico
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Correo electrónico"
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#132A43]/15 text-sm text-[#132A43] focus:outline-none focus:ring-2 focus:ring-[#5CACA0]"
                  />
                  <label htmlFor="contact-message" className="sr-only">
                    Mensaje
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="¿En qué podemos ayudarte?"
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#132A43]/15 text-sm text-[#132A43] focus:outline-none focus:ring-2 focus:ring-[#5CACA0] resize-none"
                  />
                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-[#CD7548] hover:bg-[#B25E34] text-[#F2F0E8] font-bold text-xs sm:text-sm tracking-wide flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    Enviar consulta
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
