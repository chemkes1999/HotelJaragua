import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import {
  Calendar,
  Users,
  Sparkles,
  ArrowRight,
  MapPin,
  UtensilsCrossed,
  Briefcase,
  BedDouble,
  Compass,
  Play,
  Pause,
} from 'lucide-react';
import { WavePattern } from './WavePattern';
import { HERO_SCENES } from '../data/hotelData';

export interface QuickSearchPayload {
  mode: 'stay' | 'restaurant' | 'executive';
  checkIn: string;
  checkOut: string;
  guests: number;
}

interface HeroSectionProps {
  onQuickSearch: (payload: QuickSearchPayload) => void;
}

const SCENE_DURATION_MS = 7000;

const getFutureDate = (daysFromNow: number) => {
  const date = new Date();
  date.setDate(date.getDate() + daysFromNow);
  return date.toISOString().split('T')[0];
};

export const HeroSection: React.FC<HeroSectionProps> = ({ onQuickSearch }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);

  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  const [mode, setMode] = useState<'stay' | 'restaurant' | 'executive'>('stay');
  const [checkIn, setCheckIn] = useState(getFutureDate(2));
  const [checkOut, setCheckOut] = useState(getFutureDate(4));
  const [guests, setGuests] = useState(2);

  useEffect(() => {
    if (!autoPlay) return;
    const timer = window.setInterval(() => {
      setActiveSceneIndex((prev) => (prev + 1) % HERO_SCENES.length);
    }, SCENE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [autoPlay, activeSceneIndex]);

  const activeScene = HERO_SCENES[activeSceneIndex];

  const nights = useMemo(() => {
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diff = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 1;
  }, [checkIn, checkOut]);

  const handleModeChange = (nextMode: 'stay' | 'restaurant' | 'executive') => {
    setMode(nextMode);
    if (nextMode === 'stay' && guests > 4) setGuests(4);
    if (nextMode === 'executive' && guests < 6) setGuests(12);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onQuickSearch({ mode, checkIn, checkOut, guests });
  };

  return (
    <section
      id="inicio"
      ref={sectionRef}
      className="relative min-h-[100svh] flex flex-col justify-between pt-24 sm:pt-28 pb-10 sm:pb-12 overflow-hidden bg-[#0B1B2D]"
    >
      {/* Interactive Multi-Scene Cinematic Photography with Ken Burns + Scroll Parallax */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 z-0">
        <AnimatePresence mode="sync">
          <motion.img
            key={activeScene.id}
            src={activeScene.image}
            alt={activeScene.alt}
            fetchPriority={activeSceneIndex === 0 ? 'high' : 'auto'}
            initial={{ opacity: 0, scale: 1.09 }}
            animate={{ opacity: 1, scale: 1.02 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.05, ease: 'easeInOut' },
              scale: { duration: 7.5, ease: 'easeOut' },
            }}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        </AnimatePresence>

        {/* Brand-aligned editorial gradients for crisp legibility */}
        <div className="absolute inset-0 hero-vignette" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1B2D]/90 via-[#132A43]/60 to-[#0B1B2D]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1B2D] via-transparent to-[#0B1B2D]/55" />
      </motion.div>

      {/* Signature Organic Wave Graphic from Identity Manual & Brochure */}
      <WavePattern
        variant="negative"
        className="absolute -bottom-8 right-0 w-full lg:w-[78%] h-[340px] z-[1] opacity-70"
      />

      {/* Main Editorial Grid */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 my-auto py-6 sm:py-10">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#132A43]/70 border border-[#5CACA0]/45 backdrop-blur-md shadow-lg"
            >
              <MapPin className="w-3.5 h-3.5 text-[#5CACA0]" />
              <span className="text-[11px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-[#F2F0E8]">
                Costa de Oro · Veracruz · Tradición desde 1981
              </span>
            </motion.div>

            <div className="space-y-2">
              <motion.h1
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.08 }}
                className="text-4xl sm:text-5xl lg:text-[4.15rem] font-bold tracking-tight text-[#F2F0E8] leading-[1.03]"
              >
                Tu estancia en{' '}
                <span className="font-[var(--font-editorial)] italic font-medium text-[#5CACA0] tracking-normal">
                  Veracruz
                </span>
                <span className="block mt-1">{' '}comienza aquí.</span>
              </motion.h1>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.18 }}
              className="text-base sm:text-lg text-[#F2F0E8]/85 max-w-xl leading-relaxed"
            >
              Alberca rodeada de palmeras, áreas verdes para desconectar, cocina veracruzana en{' '}
              <strong className="text-[#F2F0E8]">Restaurante Jaragua</strong> y espacios ejecutivos
              a dos minutos del mar.
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.26 }}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <a
                href="#amenidades"
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#5CACA0] hover:bg-[#459186] text-[#132A43] font-bold text-sm tracking-wide transition-all shadow-xl shadow-[#0B1B2D]/40"
              >
                <Compass className="w-4 h-4" />
                Explorar amenidades
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#habitaciones"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#F2F0E8]/10 hover:bg-[#F2F0E8]/20 text-[#F2F0E8] border border-[#F2F0E8]/25 backdrop-blur-md font-medium text-sm tracking-wide transition-all"
              >
                <BedDouble className="w-4 h-4 text-[#CD7548]" />
                Descansa con comodidad
              </a>
            </motion.div>

            {/* Mobile Scene Selector Pills */}
            <div className="flex lg:hidden items-center gap-2 pt-2">
              {HERO_SCENES.map((scene, idx) => {
                const active = idx === activeSceneIndex;
                return (
                  <button
                    key={scene.id}
                    type="button"
                    onClick={() => setActiveSceneIndex(idx)}
                    className={`px-3 py-1.5 rounded-full text-[11px] font-semibold transition-all cursor-pointer border ${
                      active
                        ? 'bg-[#F2F0E8] text-[#132A43] border-[#F2F0E8]'
                        : 'bg-[#132A43]/60 text-[#F2F0E8]/75 border-[#F2F0E8]/20'
                    }`}
                  >
                    {scene.number} · {scene.eyebrow}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Interactive 3-Atmosphere Selector (Brochure Tri-Panel Translation) */}
          <motion.div
            initial={{ opacity: 0, x: 26 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.85, delay: 0.28 }}
            className="hidden lg:flex lg:col-span-5 flex-col items-end gap-3"
          >
            <div className="w-full max-w-[390px] space-y-3">
              <div className="flex items-center justify-between px-1">
                <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#5CACA0]">
                  Atmósferas Jaragua
                </span>
                <button
                  type="button"
                  onClick={() => setAutoPlay((prev) => !prev)}
                  aria-label={autoPlay ? 'Pausar recorrido automático' : 'Reanudar recorrido automático'}
                  className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#F2F0E8]/75 hover:text-[#F2F0E8] transition-colors cursor-pointer"
                >
                  {autoPlay ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                  {autoPlay ? 'Recorrido vivo' : 'Pausado'}
                </button>
              </div>

              {HERO_SCENES.map((scene, idx) => {
                const active = idx === activeSceneIndex;
                return (
                  <button
                    key={scene.id}
                    type="button"
                    onClick={() => setActiveSceneIndex(idx)}
                    className={`group relative w-full text-left rounded-2xl overflow-hidden transition-all duration-400 cursor-pointer border backdrop-blur-md ${
                      active
                        ? 'bg-[#132A43]/90 border-[#5CACA0]/70 shadow-[0_18px_45px_rgba(11,27,45,0.55)] p-3.5'
                        : 'bg-[#0B1B2D]/55 border-[#F2F0E8]/15 hover:bg-[#132A43]/75 hover:border-[#F2F0E8]/30 p-3'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      {/* Thumbnail */}
                      <div className="relative w-20 h-14 rounded-xl overflow-hidden shrink-0 border border-[#F2F0E8]/20">
                        <img
                          src={scene.image}
                          alt={scene.eyebrow}
                          className={`w-full h-full object-cover transition-transform duration-700 ${
                            active ? 'scale-105' : 'opacity-80 group-hover:opacity-100'
                          }`}
                        />
                        <span className="absolute top-1 left-1 px-1.5 py-0.5 rounded bg-[#0B1B2D]/80 text-[9px] font-mono font-bold text-[#5CACA0]">
                          {scene.number}
                        </span>
                      </div>

                      {/* Text */}
                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#5CACA0]">
                          {scene.eyebrow}
                        </p>
                        <p className="text-sm font-bold text-[#F2F0E8] truncate">
                          {scene.label}
                        </p>
                        {active && (
                          <motion.p
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-[11px] text-[#F2F0E8]/75 line-clamp-2 mt-0.5 leading-snug"
                          >
                            {scene.caption}
                          </motion.p>
                        )}
                      </div>
                    </div>

                    {/* Live Progress Hairline on active card */}
                    {active && (
                      <div className="mt-3 h-[2px] w-full bg-[#F2F0E8]/15 rounded-full overflow-hidden">
                        {autoPlay ? (
                          <motion.div
                            key={`progress-${scene.id}-${activeSceneIndex}`}
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: SCENE_DURATION_MS / 1000, ease: 'linear' }}
                            className="h-full origin-left bg-gradient-to-r from-[#5CACA0] to-[#CD7548]"
                          />
                        ) : (
                          <div className="h-full w-full bg-[#5CACA0]" />
                        )}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Floating Direct Booking Bar */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.35 }}
        className="relative z-10 max-w-6xl mx-auto w-full px-5 sm:px-8 mt-4"
      >
        <div className="rounded-2xl sm:rounded-3xl bg-[#F2F0E8]/96 backdrop-blur-xl text-[#132A43] shadow-[0_25px_75px_rgba(6,16,28,0.55)] border border-[#F2F0E8] overflow-hidden">
          {/* Mode Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 bg-[#E6E2D5]/80 px-4 pt-3 pb-2.5 border-b border-[#132A43]/10">
            {[
              { id: 'stay' as const, label: 'Hospedaje', icon: BedDouble },
              { id: 'restaurant' as const, label: 'Restaurante', icon: UtensilsCrossed },
              { id: 'executive' as const, label: 'Sala de Reuniones', icon: Briefcase },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = mode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleModeChange(tab.id)}
                  className={`relative flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    active ? 'text-[#F2F0E8]' : 'text-[#132A43]/70 hover:text-[#132A43]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="hero-mode-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#132A43]"
                    />
                  )}
                  <Icon className={`relative z-10 w-3.5 h-3.5 ${active ? 'text-[#5CACA0]' : ''}`} />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}

            <div className="hidden md:flex items-center gap-2 ml-auto pr-2">
              {mode === 'stay' && (
                <span className="px-2.5 py-1 rounded-full bg-[#132A43]/8 text-[#132A43] text-[11px] font-bold tabular-nums">
                  {nights} {nights === 1 ? 'noche' : 'noches'}
                </span>
              )}
              <span className="inline-flex items-center gap-1.5 text-xs text-[#132A43]/70 font-medium">
                <Sparkles className="w-3.5 h-3.5 text-[#CD7548]" />
                Reserva directa sin comisiones
              </span>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3.5 items-end"
          >
            <div className="lg:col-span-3">
              <label
                htmlFor="hero-checkin"
                className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.15em] text-[#132A43]/65 mb-1.5"
              >
                <Calendar className="w-3.5 h-3.5 text-[#5CACA0]" />
                {mode === 'stay' ? 'Llegada' : 'Fecha'}
              </label>
              <input
                id="hero-checkin"
                type="date"
                value={checkIn}
                min={getFutureDate(0)}
                onChange={(e) => setCheckIn(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#132A43]/15 text-sm font-medium text-[#132A43] focus:outline-none focus:ring-2 focus:ring-[#5CACA0]"
              />
            </div>

            {mode === 'stay' ? (
              <div className="lg:col-span-3">
                <label
                  htmlFor="hero-checkout"
                  className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.15em] text-[#132A43]/65 mb-1.5"
                >
                  <Calendar className="w-3.5 h-3.5 text-[#CD7548]" />
                  Salida
                </label>
                <input
                  id="hero-checkout"
                  type="date"
                  value={checkOut}
                  min={checkIn}
                  onChange={(e) => setCheckOut(e.target.value)}
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#132A43]/15 text-sm font-medium text-[#132A43] focus:outline-none focus:ring-2 focus:ring-[#5CACA0]"
                />
              </div>
            ) : (
              <div className="lg:col-span-3">
                <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.15em] text-[#132A43]/65 mb-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#CD7548]" />
                  Experiencia
                </span>
                <div className="px-3.5 py-2.5 rounded-xl bg-white border border-[#132A43]/15 text-sm font-medium text-[#132A43]">
                  {mode === 'restaurant' ? 'Desayuno / Comida / Cena' : 'Jornada Ejecutiva'}
                </div>
              </div>
            )}

            <div className="lg:col-span-3">
              <label
                htmlFor="hero-guests"
                className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.15em] text-[#132A43]/65 mb-1.5"
              >
                <Users className="w-3.5 h-3.5 text-[#5CACA0]" />
                {mode === 'executive' ? 'Asistentes' : 'Personas'}
              </label>
              <select
                id="hero-guests"
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#132A43]/15 text-sm font-medium text-[#132A43] focus:outline-none focus:ring-2 focus:ring-[#5CACA0]"
              >
                {mode === 'executive'
                  ? [6, 8, 10, 12, 16, 20, 24].map((n) => (
                      <option key={n} value={n}>
                        {n} asistentes
                      </option>
                    ))
                  : mode === 'stay'
                    ? [1, 2, 3, 4].map((n) => (
                        <option key={n} value={n}>
                          {n} {n === 1 ? 'huésped' : 'huéspedes'}
                        </option>
                      ))
                    : [1, 2, 3, 4, 6, 8, 10].map((n) => (
                        <option key={n} value={n}>
                          {n} {n === 1 ? 'comensal' : 'comensales'}
                        </option>
                      ))}
              </select>
            </div>

            <div className="lg:col-span-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full py-3 px-5 rounded-xl bg-[#CD7548] hover:bg-[#B25E34] text-[#F2F0E8] font-bold text-sm tracking-wide flex items-center justify-center gap-2 transition-colors shadow-md shadow-[#CD7548]/30 cursor-pointer"
              >
                Reservar ahora
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </div>
          </form>
        </div>
      </motion.div>
    </section>
  );
};
