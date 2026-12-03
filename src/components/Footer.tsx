import React from 'react';
import { Phone, Mail, MapPin, Globe, ArrowUp } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { WavePattern } from './WavePattern';
import { HOTEL_CONTACT } from '../data/hotelData';

interface FooterProps {
  onOpenBooking: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBooking }) => {
  return (
    <footer className="relative bg-[#132A43] text-[#F2F0E8] overflow-hidden">
      {/* Architectural lambrín signature top bar */}
      <div className="h-2 w-full lambrin-accent" />

      {/* Negative secondary organic waves */}
      <WavePattern
        variant="negative"
        className="absolute bottom-0 right-0 w-full lg:w-[80%] h-[320px] opacity-65"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#F2F0E8]/12">
          {/* Official Principal Logo with generous 2x isolation space */}
          <div className="lg:col-span-4 space-y-5">
            <div className="p-2 inline-block">
              <BrandMark variant="principal" tone="light" className="h-20 w-auto" />
            </div>
            <p className="text-sm text-[#F2F0E8]/75 leading-relaxed max-w-sm">
              Tradición familiar, calidez humana y carácter ejecutivo en Fracc. Costa de Oro,
              Veracruz. Preservando nuestra esencia hospitalaria desde 1981.
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.22em] text-[#5CACA0]">
              Explorar
            </h4>
            <ul className="space-y-2.5 text-sm text-[#F2F0E8]/80">
              {[
                { href: '#espacios', label: 'Alberca & Áreas Verdes' },
                { href: '#habitaciones', label: 'Habitaciones & Suites' },
                { href: '#restaurante', label: 'Restaurante Jaragua' },
                { href: '#ejecutivo', label: 'Sala de Reuniones' },
                { href: '#esencia', label: 'Valores, Misión & Visión' },
                { href: '#ubicacion', label: 'Ubicación & Contacto' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-[#5CACA0] transition-colors inline-block"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Official Contact Details */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.22em] text-[#5CACA0]">
              Contacto Oficial
            </h4>
            <ul className="space-y-3 text-sm text-[#F2F0E8]/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#5CACA0] mt-0.5 shrink-0" />
                <span>
                  {HOTEL_CONTACT.addressLine1}
                  <br />
                  {HOTEL_CONTACT.addressLine2}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#5CACA0] mt-0.5 shrink-0" />
                <div className="space-y-0.5">
                  {HOTEL_CONTACT.phones.map((p) => (
                    <a
                      key={p}
                      href={`tel:${p.replace(/\s/g, '')}`}
                      className="block hover:text-[#5CACA0] transition-colors"
                    >
                      {p} <span className="text-[11px] text-[#F2F0E8]/50">(24 hrs)</span>
                    </a>
                  ))}
                  <a
                    href={`tel:${HOTEL_CONTACT.reservationsPhone.replace(/\s/g, '')}`}
                    className="block hover:text-[#5CACA0] transition-colors"
                  >
                    {HOTEL_CONTACT.reservationsPhone}{' '}
                    <span className="text-[11px] text-[#F2F0E8]/50">(Reservaciones)</span>
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#5CACA0] shrink-0" />
                <a
                  href={`mailto:${HOTEL_CONTACT.email}`}
                  className="hover:text-[#5CACA0] transition-colors break-all"
                >
                  {HOTEL_CONTACT.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Globe className="w-4 h-4 text-[#5CACA0] shrink-0" />
                <span>{HOTEL_CONTACT.website}</span>
              </li>
            </ul>
          </div>

          {/* CTA & Back to top */}
          <div className="lg:col-span-2 flex flex-col justify-between items-start lg:items-end gap-6">
            <div className="space-y-3 lg:text-right">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#CD7548]">
                Reserva Directa
              </p>
              <p className="text-xs text-[#F2F0E8]/70">
                Tarifas preferenciales para estancias directas y convenios corporativos.
              </p>
              <button
                type="button"
                onClick={onOpenBooking}
                className="px-5 py-2.5 rounded-full bg-[#CD7548] hover:bg-[#B25E34] text-[#F2F0E8] text-xs font-bold tracking-wide transition-colors cursor-pointer"
              >
                Reservar ahora
              </button>
            </div>

            <a
              href="#inicio"
              aria-label="Volver arriba"
              className="w-10 h-10 rounded-full bg-[#F2F0E8]/10 hover:bg-[#5CACA0] hover:text-[#132A43] text-[#F2F0E8] flex items-center justify-center transition-colors"
            >
              <ArrowUp className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#F2F0E8]/60">
          <p>© {new Date().getFullYear()} JARAGUA Hotel & Restaurante. Todos los derechos reservados.</p>
          <p className="tracking-wider uppercase text-[11px] text-[#5CACA0]/90">
            Hospitalidad Veracruzana desde 1981
          </p>
        </div>
      </div>
    </footer>
  );
};
