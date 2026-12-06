import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X, Phone, CalendarCheck } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { WavePattern } from './WavePattern';
import { HOTEL_CONTACT } from '../data/hotelData';

interface NavbarProps {
  onOpenBooking: () => void;
}

const NAV_LINKS = [
  { href: '#amenidades', label: 'Amenidades' },
  { href: '#habitaciones', label: 'Habitaciones' },
  { href: '#restaurante', label: 'Restaurante' },
  { href: '#ejecutivo', label: 'Reuniones' },
  { href: '#esencia', label: 'Esencia 1981' },
  { href: '#ubicacion', label: 'Contacto' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
      const scrollPos = window.scrollY + 180;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const id = NAV_LINKS[i].href.replace('#', '');
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(NAV_LINKS[i].href);
          return;
        }
      }
      setActiveSection('');
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#132A43]/95 backdrop-blur-md shadow-[0_10px_35px_rgba(11,27,45,0.28)] py-3'
            : 'bg-[#132A43]/80 backdrop-blur-sm py-4 border-b border-[#F2F0E8]/10'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
          {/* Official Horizontal Logo with clean isolation padding on approved navy surface */}
          <a
            href="#inicio"
            aria-label="Inicio — JARAGUA Hotel & Restaurante"
            className="flex items-center py-1 px-1 focus:outline-none"
          >
            <BrandMark variant="horizontal" tone="light" className="h-9 sm:h-10 w-auto" />
          </a>

          {/* Desktop navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Navegación principal">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`relative px-3.5 py-2 text-sm font-medium tracking-wide transition-colors rounded-full ${
                    isActive ? 'text-[#F2F0E8]' : 'text-[#F2F0E8]/75 hover:text-[#F2F0E8]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#5CACA0]/20 border border-[#5CACA0]/40"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={`tel:${HOTEL_CONTACT.phones[0].replace(/\s/g, '')}`}
              className="hidden xl:flex items-center gap-2 text-xs font-medium tracking-wider text-[#F2F0E8]/80 hover:text-[#5CACA0] transition-colors pr-2"
            >
              <Phone className="w-3.5 h-3.5 text-[#5CACA0]" />
              {HOTEL_CONTACT.phones[0]}
            </a>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={onOpenBooking}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#CD7548] hover:bg-[#B25E34] text-[#F2F0E8] text-sm font-semibold tracking-wide transition-colors shadow-lg shadow-[#0B1B2D]/30 cursor-pointer"
            >
              <CalendarCheck className="w-4 h-4" />
              Reservar
            </motion.button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-xl text-[#F2F0E8] hover:bg-[#F2F0E8]/10 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Scroll progress hairline */}
        <motion.div
          style={{ scaleX }}
          className="absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-[#5CACA0] via-[#CD7548] to-[#5CACA0]"
        />
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 lg:hidden bg-[#132A43] pt-24 pb-10 px-6 flex flex-col justify-between gap-8 overflow-y-auto overscroll-contain"
          >
            <WavePattern variant="negative" className="absolute bottom-0 left-0 w-full h-72 opacity-80" />

            <nav className="relative z-10 flex flex-col gap-2">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  onClick={() => setMobileOpen(false)}
                  className="py-3.5 px-4 rounded-xl text-xl font-medium text-[#F2F0E8] hover:bg-[#5CACA0]/15 hover:text-[#5CACA0] transition-colors border-b border-[#F2F0E8]/10"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>

            <div className="relative z-10 space-y-4">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenBooking();
                }}
                className="w-full py-3.5 rounded-full bg-[#CD7548] hover:bg-[#B25E34] text-[#F2F0E8] font-semibold tracking-wide flex items-center justify-center gap-2 shadow-lg cursor-pointer"
              >
                <CalendarCheck className="w-5 h-5" />
                Reservar estancia o mesa
              </button>
              <div className="flex items-center justify-between text-xs text-[#F2F0E8]/70 px-1">
                <span>{HOTEL_CONTACT.phones[0]}</span>
                <span>{HOTEL_CONTACT.email}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
