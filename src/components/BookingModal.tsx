import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  BedDouble,
  UtensilsCrossed,
  Briefcase,
  CheckCircle2,
  MessageCircle,
  Mail,
  Calendar,
  Users,
  Sparkles,
} from 'lucide-react';
import { JUNIOR_SUITE, HOTEL_CONTACT } from '../data/hotelData';
import { BrandMark } from './BrandMark';
import { useDialogA11y } from '../hooks/useDialogA11y';

export type BookingMode = 'stay' | 'restaurant' | 'executive';

export interface BookingModalInitialState {
  mode: BookingMode;
  checkIn?: string;
  checkOut?: string;
  guests?: number;
  corporateFormat?: string;
  includeCoffeeBreak?: boolean;
  corporateTotal?: number;
}

interface BookingModalProps {
  open: boolean;
  initialState: BookingModalInitialState;
  onClose: () => void;
}

const getFutureDate = (daysFromNow: number) => {
  const date = new Date();
  date.setDate(date.getDate() + daysFromNow);
  return date.toISOString().split('T')[0];
};

export const BookingModal: React.FC<BookingModalProps> = ({ open, initialState, onClose }) => {
  const dialogRef = useDialogA11y(open, onClose);
  const [mode, setMode] = useState<BookingMode>(initialState.mode);
  const [checkIn, setCheckIn] = useState<string>(initialState.checkIn ?? getFutureDate(2));
  const [checkOut, setCheckOut] = useState<string>(initialState.checkOut ?? getFutureDate(4));
  const [guests, setGuests] = useState<number>(initialState.guests ?? 2);
  const [diningSlot, setDiningSlot] = useState<string>('Comida Ejecutiva (14:00 hrs)');
  const [corporateFormat, setCorporateFormat] = useState<string>(
    initialState.corporateFormat ?? 'Junta Ejecutiva (4 hrs)',
  );
  const [includeCoffeeBreak, setIncludeCoffeeBreak] = useState<boolean>(
    initialState.includeCoffeeBreak ?? true,
  );

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [confirmedFolio, setConfirmedFolio] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setMode(initialState.mode);
      if (initialState.checkIn) setCheckIn(initialState.checkIn);
      if (initialState.checkOut) setCheckOut(initialState.checkOut);
      if (initialState.guests) setGuests(initialState.guests);
      if (initialState.corporateFormat) setCorporateFormat(initialState.corporateFormat);
      if (typeof initialState.includeCoffeeBreak === 'boolean') {
        setIncludeCoffeeBreak(initialState.includeCoffeeBreak);
      }
      setConfirmedFolio(null);
    }
  }, [open, initialState]);

  const nights = useMemo(() => {
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diff = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 1;
  }, [checkIn, checkOut]);

  const stayGuests = Math.min(Math.max(guests, 1), JUNIOR_SUITE.maxGuests);
  const stayEstimatedTotal = JUNIOR_SUITE.pricePerNight * nights;
  const corporateEstimatedTotal =
    initialState.corporateTotal ??
    3200 + guests * 180 + (includeCoffeeBreak ? guests * 165 : 0);

  const buildSummaryMessage = (folio: string) => {
    if (mode === 'stay') {
      return `Hola Hotel Jaragua, deseo confirmar mi solicitud de hospedaje (${folio}):\n• Huésped: ${fullName}\n• Habitación: ${JUNIOR_SUITE.name} (Tarifa única)\n• Fechas: ${checkIn} al ${checkOut} (${nights} ${nights === 1 ? 'noche' : 'noches'})\n• Personas: ${stayGuests}\n• Estimado: $${stayEstimatedTotal.toLocaleString('es-MX')} MXN\n• Contacto: ${phone} / ${email}${notes ? `\n• Notas: ${notes}` : ''}`;
    }
    if (mode === 'restaurant') {
      return `Hola Restaurante Jaragua, deseo reservar mesa (${folio}):\n• Nombre: ${fullName}\n• Fecha: ${checkIn}\n• Turno: ${diningSlot}\n• Comensales: ${guests}\n• Contacto: ${phone} / ${email}${notes ? `\n• Notas: ${notes}` : ''}`;
    }
    return `Hola Hotel Jaragua, solicito cotización de Sala de Juntas (${folio}):\n• Contacto: ${fullName} (${phone} / ${email})\n• Formato: ${corporateFormat}\n• Fecha tentativa: ${checkIn}\n• Asistentes: ${guests}\n• Coffee Break Jaragua: ${includeCoffeeBreak ? 'Sí' : 'No'}\n• Estimado referencia: $${corporateEstimatedTotal.toLocaleString('es-MX')} MXN + IVA${notes ? `\n• Notas: ${notes}` : ''}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setConfirmedFolio(`JAR-2026-${randomCode}`);
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0B1B2D]/80 backdrop-blur-sm"
          />

          <motion.div
            ref={dialogRef}
            tabIndex={-1}
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="relative z-10 w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-3xl bg-[#F2F0E8] text-[#132A43] shadow-2xl border border-[#F2F0E8]/70 focus:outline-none"
          >
            {/* Header Navy Band with official horizontal logo */}
            <div className="bg-[#132A43] text-[#F2F0E8] px-6 py-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <BrandMark variant="symbol" tone="light" className="h-9 w-9 shrink-0" />
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#5CACA0]">
                    Reserva Directa
                  </p>
                  <h3 id="booking-modal-title" className="text-lg sm:text-xl font-bold">
                    {confirmedFolio ? 'Solicitud registrada' : 'Planea tu experiencia en Jaragua'}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar ventana de reserva"
                className="w-9 h-9 rounded-full bg-[#F2F0E8]/10 hover:bg-[#F2F0E8]/20 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="h-1.5 w-full lambrin-accent" />

            <div className="p-6 sm:p-7">
              {confirmedFolio ? (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6 text-center py-2"
                >
                  <div className="w-16 h-16 rounded-full bg-[#5CACA0]/20 text-[#5CACA0] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <div className="space-y-1.5">
                    <span className="inline-block px-3.5 py-1 rounded-full bg-[#132A43] text-[#5CACA0] text-xs font-mono font-bold tracking-wider">
                      Folio: {confirmedFolio}
                    </span>
                    <h4 className="text-2xl font-bold text-[#132A43]">
                      ¡Gracias por elegirnos, {fullName}!
                    </h4>
                    <p className="text-sm text-[#132A43]/75 max-w-md mx-auto">
                      Tu solicitud está lista. Para confirmación inmediata con nuestro equipo de
                      recepción en Veracruz, envíala por WhatsApp o correo con un solo clic:
                    </p>
                  </div>

                  {/* Summary box */}
                  <div className="text-left rounded-2xl bg-[#F9F8F4] border border-[#132A43]/10 p-4 text-xs sm:text-sm space-y-1.5">
                    {mode === 'stay' && (
                      <>
                        <p>
                          <strong>Habitación:</strong> {JUNIOR_SUITE.name} (Tarifa única)
                        </p>
                        <p>
                          <strong>Estancia:</strong> {checkIn} al {checkOut} ({nights}{' '}
                          {nights === 1 ? 'noche' : 'noches'}) · {stayGuests}{' '}
                          {stayGuests === 1 ? 'huésped' : 'huéspedes'}
                        </p>
                        <p>
                          <strong>Tarifa estimada:</strong>{' '}
                          <span className="font-bold text-[#CD7548]">
                            ${stayEstimatedTotal.toLocaleString('es-MX')} MXN
                          </span>
                        </p>
                      </>
                    )}
                    {mode === 'restaurant' && (
                      <>
                        <p>
                          <strong>Restaurante Jaragua:</strong> {diningSlot}
                        </p>
                        <p>
                          <strong>Fecha:</strong> {checkIn} · {guests} personas
                        </p>
                      </>
                    )}
                    {mode === 'executive' && (
                      <>
                        <p>
                          <strong>Sala de Juntas:</strong> {corporateFormat}
                        </p>
                        <p>
                          <strong>Fecha tentativa:</strong> {checkIn} · {guests} ejecutivos · Coffee
                          Break: {includeCoffeeBreak ? 'Incluido' : 'No incluido'}
                        </p>
                        <p>
                          <strong>Inversión estimada:</strong>{' '}
                          <span className="font-bold text-[#CD7548]">
                            ${corporateEstimatedTotal.toLocaleString('es-MX')} MXN + IVA
                          </span>
                        </p>
                      </>
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-1">
                    <a
                      href={`https://wa.me/${HOTEL_CONTACT.whatsappDigits}?text=${encodeURIComponent(
                        buildSummaryMessage(confirmedFolio),
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-3.5 px-5 rounded-full bg-[#5CACA0] hover:bg-[#459186] text-[#132A43] font-bold text-sm flex items-center justify-center gap-2 shadow-md transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Confirmar por WhatsApp
                    </a>
                    <a
                      href={`mailto:${HOTEL_CONTACT.email}?subject=${encodeURIComponent(
                        `Solicitud ${confirmedFolio} — Hotel Jaragua`,
                      )}&body=${encodeURIComponent(buildSummaryMessage(confirmedFolio))}`}
                      className="flex-1 py-3.5 px-5 rounded-full bg-[#132A43] hover:bg-[#0B1B2D] text-[#F2F0E8] font-bold text-sm flex items-center justify-center gap-2 transition-colors"
                    >
                      <Mail className="w-4 h-4 text-[#5CACA0]" />
                      Enviar por correo
                    </a>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Mode Switcher */}
                  <div className="grid grid-cols-3 gap-2 p-1.5 rounded-2xl bg-[#E6E2D5]/80">
                    {[
                      { id: 'stay' as const, label: 'Habitación', shortLabel: 'Habitación', icon: BedDouble },
                      { id: 'restaurant' as const, label: 'Restaurante', shortLabel: 'Restaurante', icon: UtensilsCrossed },
                      { id: 'executive' as const, label: 'Sala de Reuniones', shortLabel: 'Reuniones', icon: Briefcase },
                    ].map((tab) => {
                      const Icon = tab.icon;
                      const active = mode === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setMode(tab.id)}
                          aria-pressed={active}
                          className={`min-w-0 py-2.5 px-1.5 sm:px-2 rounded-xl text-[11px] sm:text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                            active
                              ? 'bg-[#132A43] text-[#F2F0E8] shadow-sm'
                              : 'text-[#132A43]/70 hover:text-[#132A43]'
                          }`}
                        >
                          <Icon
                            className={`hidden sm:block w-3.5 h-3.5 shrink-0 ${active ? 'text-[#5CACA0]' : ''}`}
                          />
                          <span className="whitespace-nowrap sm:hidden">{tab.shortLabel}</span>
                          <span className="whitespace-nowrap hidden sm:inline">{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Mode-specific fields */}
                  {mode === 'stay' && (
                    <div className="space-y-4">
                      <div className="rounded-2xl bg-[#F9F8F4] border border-[#132A43]/12 px-4 py-3.5 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-[#132A43] text-[#5CACA0] flex items-center justify-center shrink-0">
                            <BedDouble className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="text-sm font-bold text-[#132A43]">{JUNIOR_SUITE.name}</p>
                            <p className="text-xs text-[#132A43]/65">
                              {JUNIOR_SUITE.beds} · Hasta {JUNIOR_SUITE.maxGuests} personas
                            </p>
                          </div>
                        </div>
                        <div className="text-left sm:text-right">
                          <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#5CACA0]">
                            Tarifa única
                          </span>
                          <span className="text-sm font-bold tabular-nums text-[#132A43]">
                            ${JUNIOR_SUITE.pricePerNight.toLocaleString('es-MX')} MXN / noche
                          </span>
                        </div>
                      </div>
                      <div className="grid sm:grid-cols-3 gap-3">
                        <div>
                          <label
                            htmlFor="booking-checkin"
                            className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#132A43]/65 mb-1"
                          >
                            <Calendar className="w-3 h-3 text-[#5CACA0]" /> Llegada
                          </label>
                          <input
                            id="booking-checkin"
                            type="date"
                            required
                            value={checkIn}
                            min={getFutureDate(0)}
                            onChange={(e) => setCheckIn(e.target.value)}
                            className="w-full px-3 py-2.5 rounded-xl bg-white border border-[#132A43]/15 text-sm focus:outline-none focus:ring-2 focus:ring-[#5CACA0]"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="booking-checkout"
                            className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#132A43]/65 mb-1"
                          >
                            <Calendar className="w-3 h-3 text-[#CD7548]" /> Salida
                          </label>
                          <input
                            id="booking-checkout"
                            type="date"
                            required
                            value={checkOut}
                            min={checkIn}
                            onChange={(e) => setCheckOut(e.target.value)}
                            className="w-full px-3 py-2.5 rounded-xl bg-white border border-[#132A43]/15 text-sm focus:outline-none focus:ring-2 focus:ring-[#5CACA0]"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="booking-guests-stay"
                            className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#132A43]/65 mb-1"
                          >
                            <Users className="w-3 h-3 text-[#5CACA0]" /> Huéspedes
                          </label>
                          <select
                            id="booking-guests-stay"
                            value={stayGuests}
                            onChange={(e) => setGuests(Number(e.target.value))}
                            className="w-full px-3 py-2.5 rounded-xl bg-white border border-[#132A43]/15 text-sm focus:outline-none focus:ring-2 focus:ring-[#5CACA0]"
                          >
                            {[1, 2, 3, 4].map((n) => (
                              <option key={n} value={n}>
                                {n} {n === 1 ? 'persona' : 'personas'}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                      <div className="rounded-2xl bg-[#132A43] text-[#F2F0E8] px-4 py-3 flex items-center justify-between text-xs sm:text-sm">
                        <span className="flex items-center gap-1.5">
                          <Sparkles className="w-4 h-4 text-[#5CACA0]" />
                          Estimado ({nights} {nights === 1 ? 'noche' : 'noches'})
                        </span>
                        <span className="font-bold text-base tabular-nums text-[#5CACA0]">
                          ${stayEstimatedTotal.toLocaleString('es-MX')} MXN
                        </span>
                      </div>
                    </div>
                  )}

                  {mode === 'restaurant' && (
                    <div className="grid sm:grid-cols-3 gap-3">
                      <div>
                        <label
                          htmlFor="booking-restaurant-date"
                          className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#132A43]/65 mb-1"
                        >
                          Fecha
                        </label>
                        <input
                          id="booking-restaurant-date"
                          type="date"
                          required
                          value={checkIn}
                          min={getFutureDate(0)}
                          onChange={(e) => setCheckIn(e.target.value)}
                          className="w-full px-3 py-2.5 rounded-xl bg-white border border-[#132A43]/15 text-sm focus:outline-none focus:ring-2 focus:ring-[#5CACA0]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="booking-dining-slot"
                          className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#132A43]/65 mb-1"
                        >
                          Turno
                        </label>
                        <select
                          id="booking-dining-slot"
                          value={diningSlot}
                          onChange={(e) => setDiningSlot(e.target.value)}
                          className="w-full px-3 py-2.5 rounded-xl bg-white border border-[#132A43]/15 text-sm focus:outline-none focus:ring-2 focus:ring-[#5CACA0]"
                        >
                          <option>Desayuno Veracruzano (09:00 hrs)</option>
                          <option>Comida Ejecutiva (14:00 hrs)</option>
                          <option>Cena del Golfo (20:00 hrs)</option>
                        </select>
                      </div>
                      <div>
                        <label
                          htmlFor="booking-guests-restaurant"
                          className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#132A43]/65 mb-1"
                        >
                          Comensales
                        </label>
                        <select
                          id="booking-guests-restaurant"
                          value={guests}
                          onChange={(e) => setGuests(Number(e.target.value))}
                          className="w-full px-3 py-2.5 rounded-xl bg-white border border-[#132A43]/15 text-sm focus:outline-none focus:ring-2 focus:ring-[#5CACA0]"
                        >
                          {[1, 2, 3, 4, 6, 8, 10].map((n) => (
                            <option key={n} value={n}>
                              {n} personas
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  )}

                  {mode === 'executive' && (
                    <div className="space-y-3">
                      <div className="grid sm:grid-cols-3 gap-3">
                        <div className="sm:col-span-2">
                          <label
                            htmlFor="booking-corporate-format"
                            className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#132A43]/65 mb-1"
                          >
                            Formato del evento
                          </label>
                          <select
                            id="booking-corporate-format"
                            value={corporateFormat}
                            onChange={(e) => setCorporateFormat(e.target.value)}
                            className="w-full px-3 py-2.5 rounded-xl bg-white border border-[#132A43]/15 text-sm focus:outline-none focus:ring-2 focus:ring-[#5CACA0]"
                          >
                            <option>Junta Ejecutiva (4 hrs)</option>
                            <option>Jornada Completa (8 hrs)</option>
                            <option>Desayuno de Negocios</option>
                          </select>
                        </div>
                        <div>
                          <label
                            htmlFor="booking-corporate-guests"
                            className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#132A43]/65 mb-1"
                          >
                            Asistentes
                          </label>
                          <input
                            id="booking-corporate-guests"
                            type="number"
                            min={4}
                            max={24}
                            value={guests}
                            onChange={(e) => setGuests(Number(e.target.value))}
                            className="w-full px-3 py-2.5 rounded-xl bg-white border border-[#132A43]/15 text-sm focus:outline-none focus:ring-2 focus:ring-[#5CACA0]"
                          />
                        </div>
                      </div>
                      <div className="grid sm:grid-cols-2 gap-3 items-center">
                        <div>
                          <label
                            htmlFor="booking-corporate-date"
                            className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#132A43]/65 mb-1"
                          >
                            Fecha tentativa
                          </label>
                          <input
                            id="booking-corporate-date"
                            type="date"
                            required
                            value={checkIn}
                            min={getFutureDate(0)}
                            onChange={(e) => setCheckIn(e.target.value)}
                            className="w-full px-3 py-2.5 rounded-xl bg-white border border-[#132A43]/15 text-sm focus:outline-none focus:ring-2 focus:ring-[#5CACA0]"
                          />
                        </div>
                        <label className="flex items-center gap-2.5 pt-4 text-xs font-semibold cursor-pointer">
                          <input
                            type="checkbox"
                            checked={includeCoffeeBreak}
                            onChange={(e) => setIncludeCoffeeBreak(e.target.checked)}
                            className="w-4 h-4 accent-[#CD7548]"
                          />
                          Incluir Coffee Break Jaragua
                        </label>
                      </div>
                    </div>
                  )}

                  {/* Guest Contact Details */}
                  <div className="grid sm:grid-cols-2 gap-3 pt-2 border-t border-[#132A43]/10">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="booking-name"
                        className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#132A43]/65 mb-1"
                      >
                        Nombre completo *
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Ej. María Fernanda Martínez"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#132A43]/15 text-sm focus:outline-none focus:ring-2 focus:ring-[#5CACA0]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#132A43]/65 mb-1"
                      >
                        Teléfono / WhatsApp *
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="229 000 0000"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#132A43]/15 text-sm focus:outline-none focus:ring-2 focus:ring-[#5CACA0]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="booking-email"
                        className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#132A43]/65 mb-1"
                      >
                        Correo electrónico *
                      </label>
                      <input
                        id="booking-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="correo@ejemplo.com"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#132A43]/15 text-sm focus:outline-none focus:ring-2 focus:ring-[#5CACA0]"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="booking-notes"
                        className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#132A43]/65 mb-1"
                      >
                        Comentarios o requerimientos especiales
                      </label>
                      <input
                        id="booking-notes"
                        type="text"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Ej. Factura fiscal, hora estimada de llegada, alergias..."
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#132A43]/15 text-sm focus:outline-none focus:ring-2 focus:ring-[#5CACA0]"
                      />
                    </div>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full py-3.5 rounded-full bg-[#CD7548] hover:bg-[#B25E34] text-[#F2F0E8] font-bold text-sm tracking-wide shadow-lg transition-colors cursor-pointer"
                  >
                    Generar solicitud de reserva
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
