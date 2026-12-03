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
} from 'lucide-react';
import { ROOMS, Room } from '../data/hotelData';
import { WavePattern } from './WavePattern';

interface RoomsSectionProps {
  onSelectRoomDetails: (room: Room) => void;
  onBookRoom: (room: Room) => void;
}

const CATEGORIES: Array<'Todas' | Room['category']> = ['Todas', 'Ejecutiva', 'Familiar', 'Suite'];
const NIGHT_OPTIONS = [1, 2, 3, 5];

export const RoomsSection: React.FC<RoomsSectionProps> = ({
  onSelectRoomDetails,
  onBookRoom,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'Todas' | Room['category']>('Todas');
  const [previewNights, setPreviewNights] = useState<number>(1);

  const filteredRooms =
    selectedCategory === 'Todas'
      ? ROOMS
      : ROOMS.filter((r) => r.category === selectedCategory);

  return (
    <section id="habitaciones" className="relative py-24 sm:py-28 bg-[#F2F0E8] overflow-hidden scroll-mt-20">
      {/* Subtle positive wave texture in top right */}
      <WavePattern
        variant="positive"
        flip
        className="absolute -top-12 right-0 w-[620px] h-[300px] opacity-55"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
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
                Habitaciones & Suites
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#132A43] leading-[1.08]">
              Descansa con{' '}
              <span className="font-[var(--font-editorial)] italic font-medium text-[#CD7548]">
                comodidad
              </span>
            </h2>
            <p className="mt-4 text-base text-[#132A43]/75 leading-relaxed">
              Habitaciones diseñadas para tu descanso, con el confort y la tranquilidad que
              necesitas en tu visita a Veracruz. Tonos arena, azul marino y acabados en madera
              natural.
            </p>
          </motion.div>

          {/* Interactive Controls: Category Filter + Live Stay Length Estimator */}
          <div className="flex w-full flex-col items-start gap-3 self-start sm:w-auto sm:flex-row lg:w-auto lg:flex-col lg:items-end lg:self-auto">
            <div className="inline-flex max-w-full flex-wrap items-center gap-1.5 p-1.5 rounded-full bg-[#E6E2D5]/80 border border-[#132A43]/10">
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                      active ? 'text-[#F2F0E8]' : 'text-[#132A43]/70 hover:text-[#132A43]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="room-filter-pill"
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-[#132A43]"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>

            <div className="inline-flex max-w-full flex-wrap items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F9F8F4] border border-[#132A43]/10 text-xs">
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
                    className={`px-2.5 py-1 rounded-full font-bold tabular-nums transition-colors cursor-pointer ${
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
        </div>

        {/* Rooms Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
        >
          <AnimatePresence mode="popLayout">
            {filteredRooms.map((room, index) => (
              <motion.article
                layout
                key={room.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                className="group relative flex flex-col rounded-3xl overflow-hidden bg-[#F9F8F4] border border-[#132A43]/10 shadow-[0_14px_40px_rgba(19,42,67,0.06)] hover:shadow-[0_24px_60px_rgba(19,42,67,0.14)] transition-shadow duration-500"
              >
                {/* Room Photo */}
                <div className="relative aspect-[4/3] overflow-hidden bg-[#132A43]">
                  <img
                    src={room.image}
                    alt={room.name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#132A43]/70 via-transparent to-transparent" />

                  {room.badge && (
                    <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase bg-[#132A43]/90 text-[#F2F0E8] backdrop-blur-md border border-[#F2F0E8]/15">
                      <Sparkles className="w-3 h-3 text-[#5CACA0]" />
                      {room.badge}
                    </span>
                  )}

                  {/* Price pill */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-[#F2F0E8]">
                    <div>
                      <span className="text-[11px] uppercase tracking-[0.18em] text-[#F2F0E8]/75 block">
                        {previewNights === 1
                          ? 'Tarifa desde'
                          : `Estimado ${previewNights} noches`}
                      </span>
                      <p className="text-2xl font-bold tabular-nums leading-none mt-0.5">
                        ${(room.pricePerNight * previewNights).toLocaleString('es-MX')}{' '}
                        <span className="text-xs font-normal text-[#F2F0E8]/80">
                          {previewNights === 1 ? 'MXN / noche' : 'MXN total'}
                        </span>
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectRoomDetails(room)}
                      aria-label={`Ver detalles de ${room.name}`}
                      className="w-10 h-10 rounded-full bg-[#F2F0E8]/95 text-[#132A43] flex items-center justify-center hover:bg-[#5CACA0] hover:text-[#132A43] transition-colors shadow-md cursor-pointer"
                    >
                      <ArrowUpRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Subtle Wood Lambrín Signature Accent */}
                <div className="h-1.5 w-full lambrin-accent opacity-85" />

                {/* Card Body */}
                <div className="p-6 flex flex-col flex-1 justify-between space-y-5">
                  <div className="space-y-3">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#5CACA0]">
                        Categoría {room.category}
                      </p>
                      <h3 className="text-xl font-bold text-[#132A43] mt-1 group-hover:text-[#CD7548] transition-colors">
                        {room.name}
                      </h3>
                    </div>
                    <p className="text-sm text-[#132A43]/75 leading-relaxed">
                      {room.tagline}. {room.description}
                    </p>

                    {/* Specs Strip */}
                    <div className="grid grid-cols-2 gap-2.5 pt-2 text-xs text-[#132A43]/80">
                      <div className="flex items-center gap-2 bg-[#F2F0E8] px-3 py-2 rounded-xl">
                        <Maximize2 className="w-3.5 h-3.5 text-[#5CACA0] shrink-0" />
                        <span>{room.sizeSqm} m²</span>
                      </div>
                      <div className="flex items-center gap-2 bg-[#F2F0E8] px-3 py-2 rounded-xl">
                        <Users className="w-3.5 h-3.5 text-[#5CACA0] shrink-0" />
                        <span>Hasta {room.maxGuests} pers.</span>
                      </div>
                      <div className="flex items-center gap-2 bg-[#F2F0E8] px-3 py-2 rounded-xl col-span-2">
                        <BedDouble className="w-3.5 h-3.5 text-[#CD7548] shrink-0" />
                        <span className="truncate">{room.beds}</span>
                      </div>
                    </div>

                    {/* Top 3 Amenities preview */}
                    <ul className="space-y-1.5 pt-1">
                      {room.amenities.slice(0, 3).map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-xs text-[#132A43]/75"
                        >
                          <Check className="w-3.5 h-3.5 text-[#5CACA0] shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Card Actions */}
                  <div className="pt-4 border-t border-[#132A43]/10 flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => onSelectRoomDetails(room)}
                      className="flex-1 py-2.5 px-4 rounded-xl border border-[#132A43]/20 hover:border-[#132A43] text-[#132A43] text-xs font-bold tracking-wide transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      Detalles
                    </button>
                    <motion.button
                      whileTap={{ scale: 0.97 }}
                      type="button"
                      onClick={() => onBookRoom(room)}
                      className="flex-1 py-2.5 px-4 rounded-xl bg-[#132A43] hover:bg-[#CD7548] text-[#F2F0E8] text-xs font-bold tracking-wide transition-colors cursor-pointer"
                    >
                      Reservar
                    </motion.button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Complimentary Perks Ribbon */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 rounded-2xl bg-[#132A43] text-[#F2F0E8] px-6 py-5 flex flex-wrap items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#5CACA0]/20 border border-[#5CACA0]/40 flex items-center justify-center text-[#5CACA0]">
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
