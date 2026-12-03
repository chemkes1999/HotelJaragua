import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UtensilsCrossed, Clock, Sparkles, CalendarCheck } from 'lucide-react';
import { RESTAURANT_MENUS, MenuCategory, HOTEL_CONTACT } from '../data/hotelData';
import { WavePattern } from './WavePattern';
import { BrandMark } from './BrandMark';

interface RestaurantSectionProps {
  onReserveTable: () => void;
}

const GALLERY_ITEMS = [
  {
    id: 'festin',
    label: 'Desayuno Veracruzano',
    caption: 'Auténtico festín jarocho con picaditas, huevos tirados, plátanos machos y antojitos hechos al momento.',
    src: '/images/real/restaurante-festin.jpg',
  },
  {
    id: 'mesa',
    label: 'Parrilla & Tradición',
    caption: 'Cortes a la plancha, guacamole fresco, agua de jamaica y la atención cercana de Restaurante Jaragua.',
    src: '/images/real/restaurante-mesa.jpg',
  },
  {
    id: 'picaditas',
    label: 'Picaditas Costeñas',
    caption: 'Recién palmeadas con salsas tradicionales de la casa, queso fresco de rancho y aguacate.',
    src: '/images/real/restaurante-picaditas.jpg',
  },
  {
    id: 'camarones',
    label: 'Servicio a la Alberca',
    caption: 'Camarones frescos al aguacate y bebidas tropicales directo en tu camastro o palapa.',
    src: '/images/real/restaurante-camarones.jpg',
  },
];

export const RestaurantSection: React.FC<RestaurantSectionProps> = ({ onReserveTable }) => {
  const [activeMenuId, setActiveMenuId] = useState<MenuCategory['id']>('ejecutivo');
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  const activeMenu = RESTAURANT_MENUS.find((m) => m.id === activeMenuId) ?? RESTAURANT_MENUS[0];
  const activePhoto = GALLERY_ITEMS[activePhotoIndex];

  return (
    <section
      id="restaurante"
      className="relative py-24 sm:py-28 bg-[#132A43] text-[#F2F0E8] overflow-hidden scroll-mt-20"
    >
      {/* Negative organic wave texture */}
      <WavePattern
        variant="negative"
        className="absolute bottom-0 left-0 w-full h-[380px] opacity-70"
      />
      <WavePattern
        variant="negative"
        flip
        className="absolute -top-16 right-0 w-[600px] h-[280px] opacity-40"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        {/* Top Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14"
        >
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1px] w-10 bg-[#5CACA0]" />
              <span className="text-xs font-bold tracking-[0.24em] uppercase text-[#5CACA0]">
                Restaurante Jaragua
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.1]">
              Sabores del Golfo con{' '}
              <span className="font-[var(--font-editorial)] italic font-medium text-[#5CACA0]">
                sazón veracruzana
              </span>{' '}
              en cada tiempo
            </h2>
            <p className="mt-4 text-base text-[#F2F0E8]/78 leading-relaxed">
              Abierto tanto para huéspedes como para visitantes de Veracruz. Desde el tradicional
              lechero de la mañana hasta nuestro Menú Ejecutivo de mediodía y cenas junto a la brisa.
            </p>
          </div>

          <div className="flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-[#F2F0E8]/8 border border-[#F2F0E8]/15 self-start lg:self-auto">
            <Clock className="w-4 h-4 text-[#CD7548]" />
            <div className="text-xs">
              <p className="font-bold text-[#F2F0E8]">Servicio continuo</p>
              <p className="text-[#F2F0E8]/70">{HOTEL_CONTACT.restaurantHours}</p>
            </div>
          </div>
        </motion.div>

        {/* Split Interactive Showcase */}
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Interactive Editorial Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-6 space-y-4"
          >
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-[#F2F0E8]/15 bg-[#0B1B2D] shadow-2xl">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activePhoto.id}
                  src={activePhoto.src}
                  alt={activePhoto.label}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.45 }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1B2D]/92 via-[#0B1B2D]/25 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0B1B2D]/85 backdrop-blur-md border border-[#5CACA0]/45 text-[11px] font-bold uppercase tracking-[0.2em] text-[#F2F0E8]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#5CACA0]" aria-hidden="true" />
                  {activePhoto.label}
                </span>
                <p className="text-sm text-[#F2F0E8]/95 mt-2">{activePhoto.caption}</p>
              </div>
            </div>

            {/* Thumbnail Selector */}
            <div className="grid grid-cols-4 gap-3">
              {GALLERY_ITEMS.map((item, idx) => {
                const selected = idx === activePhotoIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActivePhotoIndex(idx)}
                    className={`group relative rounded-2xl overflow-hidden aspect-[4/3] border-2 transition-all cursor-pointer ${
                      selected
                        ? 'border-[#5CACA0] shadow-lg scale-[1.02]'
                        : 'border-transparent opacity-65 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={item.src}
                      alt={item.label}
                      className="w-full h-full object-cover"
                    />
                    <span className="sr-only">{item.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Dining Experience Highlights */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="rounded-2xl bg-[#F2F0E8]/6 border border-[#F2F0E8]/12 p-4">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#5CACA0]">
                  Comidas Ejecutivas
                </p>
                <p className="text-sm text-[#F2F0E8]/80 mt-1">
                  Menú de 3 tiempos ágil, ideal para reuniones de trabajo en Costa de Oro.
                </p>
              </div>
              <div className="rounded-2xl bg-[#F2F0E8]/6 border border-[#F2F0E8]/12 p-4">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#CD7548]">
                  Eventos Privados
                </p>
                <p className="text-sm text-[#F2F0E8]/80 mt-1">
                  Desayunos corporativos y cenas familiares con montaje personalizado.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Wooden-Base Portamenú (Inspired by Catalog p.9) */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-6"
          >
            {/* Menu Switcher Tabs */}
            <div className="flex flex-wrap gap-2 mb-5">
              {RESTAURANT_MENUS.map((menu) => {
                const active = menu.id === activeMenuId;
                return (
                  <button
                    key={menu.id}
                    type="button"
                    onClick={() => setActiveMenuId(menu.id)}
                    className={`relative px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'text-[#132A43]'
                        : 'text-[#F2F0E8]/75 hover:text-[#F2F0E8] bg-[#F2F0E8]/8'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="restaurant-menu-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-[#F2F0E8]"
                      />
                    )}
                    <span className="relative z-10">{menu.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Physical Portamenú Card Stand */}
            <div className="relative">
              {/* Cream Paper Menu Card */}
              <div className="rounded-t-3xl rounded-b-xl bg-[#F2F0E8] text-[#132A43] p-6 sm:p-8 shadow-2xl border border-[#F2F0E8]/80">
                {/* Official Dark Logo centered cleanly on approved #F2F0E8 stock */}
                <div className="flex flex-col items-center text-center pb-5 border-b border-[#132A43]/12">
                  <BrandMark variant="principal" tone="dark" className="h-16 w-auto mb-3" />
                  <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#5CACA0]">
                    {activeMenu.label}
                  </p>
                  <p className="text-xs text-[#132A43]/65 mt-1">{activeMenu.schedule}</p>
                </div>

                {/* Animated Menu Sections */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeMenu.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.28 }}
                    className="py-5 space-y-6"
                  >
                    <p className="text-xs italic text-center text-[#132A43]/70">
                      {activeMenu.subtitle}
                    </p>

                    {activeMenu.sections.map((section) => (
                      <div key={section.title} className="space-y-3">
                        <div className="flex items-center gap-3">
                          <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#CD7548]">
                            {section.title}
                          </span>
                          <span className="flex-1 h-[1px] bg-[#132A43]/12" />
                        </div>

                        <div className="space-y-3.5">
                          {section.items.map((item) => (
                            <div
                              key={item.name}
                              className="group flex items-start justify-between gap-4"
                            >
                              <div className="space-y-0.5">
                                <div className="flex flex-wrap items-center gap-2">
                                  <h4 className="text-sm sm:text-base font-bold text-[#132A43] group-hover:text-[#CD7548] transition-colors">
                                    {item.name}
                                  </h4>
                                  {item.tag && (
                                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#5CACA0]/18 text-[#132A43]">
                                      <Sparkles className="w-2.5 h-2.5 text-[#5CACA0]" />
                                      {item.tag}
                                    </span>
                                  )}
                                </div>
                                <p className="text-xs text-[#132A43]/70 leading-relaxed">
                                  {item.description}
                                </p>
                              </div>
                              <span className="text-sm font-bold text-[#132A43] tabular-nums shrink-0 pt-0.5">
                                ${item.price}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </motion.div>
                </AnimatePresence>

                <div className="pt-4 border-t border-[#132A43]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <span className="text-[11px] text-[#132A43]/60 flex items-center gap-1.5">
                    <UtensilsCrossed className="w-3.5 h-3.5 text-[#5CACA0]" />
                    Precios en MXN con IVA incluido
                  </span>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    type="button"
                    onClick={onReserveTable}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#132A43] hover:bg-[#CD7548] text-[#F2F0E8] text-xs font-bold tracking-wide transition-colors cursor-pointer"
                  >
                    <CalendarCheck className="w-4 h-4" />
                    Reservar mesa
                  </motion.button>
                </div>
              </div>

              {/* Wooden Base Stand visual echo from Catalog p.9 */}
              <div className="mx-3 h-5 rounded-b-2xl bg-gradient-to-b from-[#CD7548] to-[#9C4F28] shadow-xl border-t border-[#F2F0E8]/20" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
