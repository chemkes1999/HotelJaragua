import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Maximize2,
  Users,
  BedDouble,
  Compass,
  CheckCircle2,
  Sparkles,
  CalendarCheck,
} from 'lucide-react';
import { Room, HOTEL_CONTACT } from '../data/hotelData';
import { useDialogA11y } from '../hooks/useDialogA11y';

interface RoomDetailModalProps {
  room: Room | null;
  onClose: () => void;
  onBookRoom: (room: Room) => void;
}

export const RoomDetailModal: React.FC<RoomDetailModalProps> = ({
  room,
  onClose,
  onBookRoom,
}) => {
  const dialogRef = useDialogA11y(Boolean(room), onClose);
  const [activeImgIdx, setActiveImgIdx] = useState(0);

  useEffect(() => {
    setActiveImgIdx(0);
  }, [room]);

  const gallery = room?.gallery?.length
    ? room.gallery
    : room
      ? [{ src: room.image, caption: room.name }]
      : [];
  const activeItem = gallery[activeImgIdx] ?? gallery[0];
  const activeSrc = activeItem?.src ?? room?.image ?? '';
  const activeCaption = activeItem?.caption ?? room?.name ?? '';

  return (
    <AnimatePresence>
      {room && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="room-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0B1B2D]/75 backdrop-blur-sm"
          />

          {/* Modal Sheet */}
          <motion.div
            ref={dialogRef}
            tabIndex={-1}
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#F2F0E8] text-[#132A43] shadow-2xl border border-[#F2F0E8]/60 focus:outline-none"
          >
            {/* Header Image with Interactive Real Photo Switcher */}
            <div className="relative h-64 sm:h-80 overflow-hidden bg-[#132A43]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeSrc}
                  src={activeSrc}
                  alt={activeCaption}
                  initial={{ opacity: 0.2, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.2 }}
                  transition={{ duration: 0.35 }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1B2D]/92 via-[#132A43]/40 to-transparent" />

              {gallery.length > 1 && (
                <div className="absolute top-4 left-4 right-16 flex flex-wrap items-center gap-1.5 sm:gap-2 z-10">
                  {gallery.map((item, idx) => (
                    <button
                      key={item.src}
                      type="button"
                      onClick={() => setActiveImgIdx(idx)}
                      aria-label={`Ver foto ${idx + 1}: ${item.caption}`}
                      aria-pressed={idx === activeImgIdx}
                      className={`w-10 h-8 sm:w-12 sm:h-9 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                        idx === activeImgIdx
                          ? 'border-[#5CACA0] scale-105 shadow-md'
                          : 'border-[#F2F0E8]/40 opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img src={item.src} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}

              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar detalles"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#132A43]/80 hover:bg-[#132A43] text-[#F2F0E8] flex items-center justify-center backdrop-blur-md transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="absolute bottom-5 left-6 right-6 flex flex-wrap items-end justify-between gap-4 text-[#F2F0E8]">
                <div>
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0B1B2D]/85 backdrop-blur-md border border-[#5CACA0]/45 text-[11px] font-bold uppercase tracking-[0.2em] text-[#F2F0E8] shadow-sm mb-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#5CACA0]" aria-hidden="true" />
                    {room.subtitle}
                  </span>
                  <h3 id="room-modal-title" className="text-2xl sm:text-3xl font-bold drop-shadow-[0_2px_10px_rgba(11,27,45,0.65)]">
                    {room.name}
                  </h3>
                  <p className="text-xs text-[#F2F0E8]/90 mt-0.5">{activeCaption}</p>
                </div>
                <div className="text-right">
                  <span className="text-[11px] uppercase tracking-wider text-[#F2F0E8]/75 block">
                    Tarifa única
                  </span>
                  <span className="text-2xl font-bold tabular-nums">
                    ${room.pricePerNight.toLocaleString('es-MX')} MXN
                  </span>
                  <span className="text-xs text-[#F2F0E8]/80"> / noche</span>
                </div>
              </div>
            </div>

            <div className="h-2 w-full lambrin-accent" />

            {/* Modal Content */}
            <div className="p-6 sm:p-8 space-y-6">
              <p className="text-base text-[#132A43]/80 leading-relaxed">{room.description}</p>

              {/* Key specs */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { icon: Maximize2, label: 'Superficie', value: `${room.sizeSqm} m²` },
                  { icon: BedDouble, label: 'Camas', value: room.beds },
                  { icon: Users, label: 'Capacidad', value: `${room.maxGuests} personas` },
                  { icon: Compass, label: 'Orientación', value: room.view },
                ].map((spec) => {
                  const Icon = spec.icon;
                  return (
                    <div
                      key={spec.label}
                      className="p-3.5 rounded-2xl bg-[#F9F8F4] border border-[#132A43]/10"
                    >
                      <Icon className="w-4 h-4 text-[#5CACA0] mb-1.5" />
                      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#132A43]/55">
                        {spec.label}
                      </p>
                      <p className="text-xs sm:text-sm font-bold text-[#132A43] mt-0.5">
                        {spec.value}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Highlights */}
              <div className="rounded-2xl bg-[#132A43] text-[#F2F0E8] p-5 space-y-2.5">
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#5CACA0]">
                  <Sparkles className="w-3.5 h-3.5" />
                  Lo que distingue a nuestras Junior Suites
                </p>
                <ul className="space-y-1.5">
                  {room.highlights.map((h) => (
                    <li key={h} className="text-sm text-[#F2F0E8]/85 flex items-start gap-2">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#CD7548] shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Full Amenities */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#132A43]/60 mb-3">
                  Amenidades incluidas
                </h4>
                <div className="grid sm:grid-cols-2 gap-2.5">
                  {room.amenities.map((amenity) => (
                    <div
                      key={amenity}
                      className="flex items-center gap-2.5 text-sm text-[#132A43]/85 bg-[#F9F8F4] px-3.5 py-2.5 rounded-xl border border-[#132A43]/8"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#5CACA0] shrink-0" />
                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer Action */}
              <div className="pt-4 border-t border-[#132A43]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-[#132A43]/65">
                  Check-in {HOTEL_CONTACT.checkIn} · Check-out {HOTEL_CONTACT.checkOut} · {HOTEL_CONTACT.cancellationPolicy}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onBookRoom(room);
                  }}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#CD7548] hover:bg-[#B25E34] text-[#F2F0E8] font-bold text-sm tracking-wide transition-colors shadow-lg cursor-pointer"
                >
                  <CalendarCheck className="w-4 h-4" />
                  Reservar esta habitación
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
