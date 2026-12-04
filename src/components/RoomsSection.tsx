import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BedDouble,
  Maximize2,
  Users,
  Eye,
  ArrowUpRight,
  Check,
  Wifi,
  Sparkles,
  Compass,
  ChevronLeft,
  ChevronRight,
  CalendarCheck,
} from 'lucide-react';
import { JUNIOR_SUITE, Room } from '../data/hotelData';
import { WavePattern } from './WavePattern';

interface RoomsSectionProps {
  onSelectRoomDetails: (room: Room) => void;
  onBookRoom: (room: Room) => void;
}

const NIGHT_OPTIONS = [1, 2, 3, 5];

export const RoomsSection: React.FC<RoomsSectionProps> = ({
  onSelectRoomDetails,
  onBookRoom,
}) => {
  const room = JUNIOR_SUITE;
  const [previewNights, setPreviewNights] = useState<number>(1);
  const [activeImgIdx, setActiveImgIdx] = useState<number>(0);

  const gallery = room.gallery;
  const activePhoto = gallery[activeImgIdx] ?? { src: room.image, caption: room.name };
  const totalPrice = room.pricePerNight * previewNights;

  const handlePrevPhoto = () => {
    setActiveImgIdx((prev) => (prev - 1 + gallery.length) % gallery.length);
  };

  const handleNextPhoto = () => {
    setActiveImgIdx((prev) => (prev + 1) % gallery.length);
  };

  return (
    <section
      id="habitaciones"
      className="relative py-24 sm:py-28 bg-[#F2F0E8] overflow-hidden scroll-mt-20"
    >
      {/* Subtle positive wave texture in top right */}
      <WavePattern
        variant="positive"
        flip
        className="absolute -top-12 right-0 w-[620px] h-[300px] opacity-55"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1px] w-10 bg-[#132A43]" />
              <span className="text-xs font-bold tracking-[0.24em] uppercase text-[#5CACA0]">
                Nuestras Habitaciones · Tarifa Única
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#132A43] leading-[1.08]">
              Descansa con{' '}
              <span className="font-[var(--font-editorial)] italic font-medium text-[#CD7548]">
                comodidad
              </span>
            </h2>
            <p className="mt-4 text-base text-[#132A43]/75 leading-relaxed">
              Todas nuestras habitaciones son Junior Suites con la misma distribución amplia,
              equipamiento completo y un costo único por noche, sin categorías ni diferencias.
            </p>
          </motion.div>

          {/* Live Stay Length Estimator */}
          <div className="inline-flex max-w-full flex-wrap items-center gap-1.5 px-3 py-2 sm:py-1.5 rounded-2xl sm:rounded-full bg-[#F9F8F4] border border-[#132A43]/10 text-xs self-start lg:self-auto shadow-sm">
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#132A43]/60 px-1.5">
              Calcular:
            </span>
            {NIGHT_OPTIONS.map((n) => {
              const active = previewNights === n;
              return (
                <button
                  key={n}
                  type="button"
                  onClick={() => setPreviewNights(n)}
                  aria-pressed={active}
                  className={`px-3 py-1.5 rounded-full font-bold tabular-nums transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#CD7548] text-[#F2F0E8]'
                      : 'text-[#132A43]/70 hover:bg-[#E6E2D5]'
                  }`}
                >
                  {n} {n === 1 ? 'noche' : 'noches'}
                </button>
              );
            })}
          </div>
        </div>

        {/* Unified Editorial Showcase for the Single Room Standard */}
        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl overflow-hidden bg-[#F9F8F4] border border-[#132A43]/10 shadow-[0_18px_50px_rgba(19,42,67,0.08)]"
        >
          {/* Signature Wood Lambrín Accent */}
          <div className="h-1.5 w-full lambrin-accent" />

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Column: Interactive Real-Photo Gallery */}
            <div className="lg:col-span-7 flex flex-col bg-[#132A43]">
              <div className="relative flex-1 min-h-[300px] sm:min-h-[390px] lg:min-h-[450px] overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activePhoto.src}
                    src={activePhoto.src}
                    alt={activePhoto.caption}
                    initial={{ opacity: 0.25, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.25 }}
                    transition={{ duration: 0.35 }}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1B2D]/85 via-[#0B1B2D]/15 to-[#0B1B2D]/25" />

                {/* Top Overlay: Badge + Expand */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-3 z-10">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[11px] font-bold tracking-wider uppercase bg-[#132A43]/90 text-[#F2F0E8] backdrop-blur-md border border-[#5CACA0]/35">
                    <Sparkles className="w-3.5 h-3.5 text-[#5CACA0]" />
                    {room.badge} · Misma habitación para todos
                  </span>

                  <button
                    type="button"
                    onClick={() => onSelectRoomDetails(room)}
                    aria-label={`Ampliar galería y detalles de ${room.name}`}
                    className="w-10 h-10 rounded-full bg-[#F2F0E8]/95 text-[#132A43] flex items-center justify-center hover:bg-[#5CACA0] transition-colors shadow-md cursor-pointer shrink-0"
                  >
                    <ArrowUpRight className="w-5 h-5" />
                  </button>
                </div>

                {/* Bottom Overlay: Caption + Carousel Controls */}
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4 z-10 text-[#F2F0E8]">
                  <div className="min-w-0">
                    <span className="inline-block text-[10px] font-mono font-bold tracking-[0.2em] uppercase text-[#5CACA0] mb-1">
                      Foto {String(activeImgIdx + 1).padStart(2, '0')} /{' '}
                      {String(gallery.length).padStart(2, '0')}
                    </span>
                    <p className="text-xs sm:text-sm font-medium text-[#F2F0E8]/95 leading-snug">
                      {activePhoto.caption}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={handlePrevPhoto}
                      aria-label="Foto anterior de la habitación"
                      className="w-9 h-9 rounded-full bg-[#132A43]/80 hover:bg-[#5CACA0] hover:text-[#132A43] text-[#F2F0E8] border border-[#F2F0E8]/20 backdrop-blur-md flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNextPhoto}
                      aria-label="Siguiente foto de la habitación"
                      className="w-9 h-9 rounded-full bg-[#132A43]/80 hover:bg-[#5CACA0] hover:text-[#132A43] text-[#F2F0E8] border border-[#F2F0E8]/20 backdrop-blur-md flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Thumbnail Strip of All 5 Real Photos */}
              <div className="grid grid-cols-5 gap-2 sm:gap-2.5 p-3 sm:p-4 bg-[#132A43] border-t border-[#F2F0E8]/10">
                {gallery.map((photo, idx) => {
                  const isActive = idx === activeImgIdx;
                  return (
                    <button
                      key={photo.src}
                      type="button"
                      onClick={() => setActiveImgIdx(idx)}
                      aria-label={`Ver foto ${idx + 1}: ${photo.caption}`}
                      aria-pressed={isActive}
                      className={`relative aspect-[4/3] rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                        isActive
                          ? 'border-[#CD7548] ring-2 ring-[#CD7548]/40 opacity-100 scale-[1.02]'
                          : 'border-transparent opacity-65 hover:opacity-100 hover:border-[#5CACA0]/60'
                      }`}
                    >
                      <img
                        src={photo.src}
                        alt=""
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Single-Rate Details & Amenities */}
            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-5">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#459186]">
                    {room.subtitle}
                  </p>
                  <h3 className="text-2xl sm:text-3xl font-bold text-[#132A43] mt-1">
                    {room.name}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#132A43]/75 leading-relaxed">
                    {room.description}
                  </p>
                </div>

                {/* Single Rate Highlight Block */}
                <div className="rounded-2xl bg-[#132A43] text-[#F2F0E8] p-5 space-y-2 shadow-md">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#5CACA0]">
                      {previewNights === 1
                        ? 'Costo único por noche'
                        : `Estimado · ${previewNights} noches`}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#F2F0E8]/10 text-[10px] font-semibold uppercase tracking-wider text-[#F2F0E8]/85 whitespace-nowrap shrink-0">
                      Sin categorías
                    </span>
                  </div>
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                    <p className="text-3xl sm:text-4xl font-bold tabular-nums leading-none">
                      ${totalPrice.toLocaleString('es-MX')}
                    </p>
                    <span className="text-xs sm:text-sm text-[#F2F0E8]/80 font-medium">
                      {previewNights === 1 ? 'MXN / noche' : 'MXN total'}
                    </span>
                  </div>
                  <p className="text-xs text-[#F2F0E8]/70">
                    {previewNights === 1
                      ? 'Misma tarifa y equipamiento en cada una de nuestras habitaciones.'
                      : `$${room.pricePerNight.toLocaleString('es-MX')} MXN × ${previewNights} noches · Tarifa única por habitación.`}
                  </p>
                </div>

                {/* Key Specs Grid */}
                <div className="grid grid-cols-2 gap-2.5 text-xs text-[#132A43]/85">
                  <div className="flex items-center gap-2 bg-[#F2F0E8] px-3 py-2.5 rounded-xl col-span-2 sm:col-span-1">
                    <BedDouble className="w-4 h-4 text-[#CD7548] shrink-0" />
                    <span className="font-medium leading-snug">{room.beds}</span>
                  </div>
                  <div className="flex items-center gap-2 bg-[#F2F0E8] px-3 py-2.5 rounded-xl">
                    <Users className="w-4 h-4 text-[#5CACA0] shrink-0" />
                    <span className="font-medium">Hasta {room.maxGuests} pers.</span>
                  </div>
                  <div className="flex items-center gap-2 bg-[#F2F0E8] px-3 py-2.5 rounded-xl">
                    <Maximize2 className="w-4 h-4 text-[#5CACA0] shrink-0" />
                    <span className="font-medium">{room.sizeSqm} m² amplios</span>
                  </div>
                  <div className="flex items-center gap-2 bg-[#F2F0E8] px-3 py-2.5 rounded-xl col-span-2 sm:col-span-1">
                    <Compass className="w-4 h-4 text-[#CD7548] shrink-0" />
                    <span className="font-medium leading-snug">{room.view}</span>
                  </div>
                </div>

                {/* Official Amenities List */}
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#132A43]/55 mb-2.5">
                    Cada habitación incluye
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-1.5">
                    {room.amenities.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-xs text-[#132A43]/80"
                      >
                        <Check className="w-3.5 h-3.5 text-[#5CACA0] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Card Actions */}
              <div className="pt-4 border-t border-[#132A43]/10 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onSelectRoomDetails(room)}
                  className="sm:flex-1 py-3 px-4 rounded-xl border border-[#132A43]/20 hover:border-[#132A43] text-[#132A43] text-xs font-bold tracking-wide transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Eye className="w-4 h-4" />
                  Ver detalles
                </button>
                <motion.button
                  whileTap={{ scale: 0.98 }}
                  type="button"
                  onClick={() => onBookRoom(room)}
                  className="sm:flex-[1.35] py-3 px-5 rounded-xl bg-[#CD7548] hover:bg-[#B25E34] text-[#F2F0E8] text-xs sm:text-sm font-bold tracking-wide transition-colors flex items-center justify-center gap-2 shadow-md cursor-pointer"
                >
                  <CalendarCheck className="w-4 h-4" />
                  Reservar Junior Suite
                </motion.button>
              </div>
            </div>
          </div>
        </motion.article>

        {/* Complimentary Perks Ribbon */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-10 rounded-2xl bg-[#132A43] text-[#F2F0E8] px-6 py-5 flex flex-wrap items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#5CACA0]/20 border border-[#5CACA0]/40 flex items-center justify-center text-[#5CACA0] shrink-0">
              <Wifi className="w-4 h-4" />
            </div>
            <div>
              <p className="text-sm font-bold">Todas nuestras estancias incluyen</p>
              <p className="text-xs text-[#F2F0E8]/70">
                Wi-Fi fibra óptica · Estacionamiento privado · Atención 24 hrs · Facturación inmediata
              </p>
            </div>
          </div>
          <span className="text-xs font-semibold tracking-wider uppercase text-[#5CACA0]">
            Check-in 15:00 hrs · Check-out 12:00 hrs
          </span>
        </motion.div>
      </div>
    </section>
  );
};
