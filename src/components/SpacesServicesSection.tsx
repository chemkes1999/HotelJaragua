import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Waves,
  UtensilsCrossed,
  Trees,
  Users,
  Clock,
  MapPin,
  ArrowUpRight,
  Check,
} from 'lucide-react';
import { BROCHURE_SERVICES, BrochureService } from '../data/hotelData';
import { WavePattern } from './WavePattern';

interface SpacesServicesSectionProps {
  onBookStay: () => void;
  onBookExecutive: () => void;
}

const SERVICE_ICONS: Record<BrochureService['id'], React.ComponentType<{ className?: string }>> = {
  alberca: Waves,
  restaurante: UtensilsCrossed,
  'areas-verdes': Trees,
  'sala-reuniones': Users,
};

export const SpacesServicesSection: React.FC<SpacesServicesSectionProps> = ({
  onBookStay,
  onBookExecutive,
}) => {
  const [activeId, setActiveId] = useState<BrochureService['id']>('alberca');
  const activeService =
    BROCHURE_SERVICES.find((s) => s.id === activeId) ?? BROCHURE_SERVICES[0];

  const handleAction = (action: BrochureService['ctaAction']) => {
    if (action === 'book-stay') {
      onBookStay();
      return;
    }
    if (action === 'book-executive') {
      onBookExecutive();
      return;
    }
    const targetId = action === 'goto-restaurant' ? 'restaurante' : 'habitaciones';
    document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="espacios"
      className="relative py-24 sm:py-28 bg-[#F2F0E8] text-[#132A43] overflow-hidden"
    >
      {/* Positive Organic Wave Accent mirroring the Brochure Interior */}
      <WavePattern
        variant="positive"
        className="absolute -top-10 left-0 w-[680px] h-[300px] opacity-55"
      />
      <WavePattern
        variant="positive"
        flip
        className="absolute bottom-0 right-0 w-[620px] h-[280px] opacity-45"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header Row: Brochure Title + 4 Official Services Index */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="max-w-xl"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1px] w-10 bg-[#132A43]" />
              <span className="text-xs font-bold tracking-[0.26em] uppercase text-[#5CACA0]">
                Servicios & Experiencias
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#132A43] leading-[1.08]">
              Espacios para{' '}
              <span className="font-[var(--font-editorial)] italic font-medium text-[#CD7548]">
                disfrutar
              </span>
            </h2>
            <p className="mt-4 text-base text-[#132A43]/78 leading-relaxed">
              Áreas cómodas y versátiles para convivir, relajarte o compartir momentos especiales
              durante tu estancia. Selecciona cada servicio para recorrerlo.
            </p>
          </motion.div>

          {/* Brochure Services Quick Switcher Pills */}
          <div className="inline-flex flex-wrap lg:flex-nowrap items-center gap-1 p-1.5 rounded-2xl lg:rounded-full bg-[#E6E2D5]/90 border border-[#132A43]/10 self-start lg:self-auto shrink-0">
            {BROCHURE_SERVICES.map((service) => {
              const Icon = SERVICE_ICONS[service.id];
              const isActive = service.id === activeId;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setActiveId(service.id)}
                  className={`relative flex items-center gap-1.5 px-3.5 py-2 rounded-xl lg:rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    isActive ? 'text-[#F2F0E8]' : 'text-[#132A43]/75 hover:text-[#132A43]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="services-tab-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-xl lg:rounded-full bg-[#132A43]"
                    />
                  )}
                  <Icon
                    className={`relative z-10 w-3.5 h-3.5 ${
                      isActive ? 'text-[#5CACA0]' : 'text-[#CD7548]'
                    }`}
                  />
                  <span className="relative z-10">{service.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* DESKTOP: Interactive Expanding Panoramic Accordion */}
        <div
          className="hidden lg:flex gap-3.5 h-[560px] w-full"
          role="tablist"
          aria-label="Servicios y espacios del Hotel Jaragua"
        >
          {BROCHURE_SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.id];
            const isActive = service.id === activeId;

            return (
              <div
                key={service.id}
                role="tab"
                tabIndex={0}
                aria-selected={isActive}
                onClick={() => setActiveId(service.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveId(service.id);
                  }
                }}
                style={{ flexGrow: isActive ? 3.5 : 1 }}
                className={`group relative rounded-[2rem] overflow-hidden cursor-pointer border transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] flex flex-col justify-between min-w-[112px] ${
                  isActive
                    ? 'border-[#132A43]/20 shadow-[0_28px_70px_rgba(19,42,67,0.22)]'
                    : 'border-[#132A43]/15 hover:border-[#5CACA0]/60 shadow-md'
                }`}
              >
                {/* Full-bleed Photography */}
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  className={`absolute inset-0 w-full h-full object-cover transition-transform duration-1000 ease-out ${
                    isActive
                      ? 'scale-[1.03]'
                      : 'scale-110 brightness-[0.65] group-hover:brightness-[0.82] group-hover:scale-105'
                  }`}
                />

                {/* Layered Gradient Scrim */}
                <div
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    isActive
                      ? 'bg-gradient-to-t from-[#0B1B2D]/95 via-[#132A43]/65 to-[#0B1B2D]/30'
                      : 'bg-gradient-to-t from-[#0B1B2D]/90 via-[#132A43]/55 to-[#0B1B2D]/45'
                  }`}
                />

                {/* Top Lambrín Signature Accent on active panel */}
                <div
                  className={`relative z-10 h-1.5 w-full lambrin-accent transition-opacity duration-500 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />

                {/* Top Header inside Panel */}
                <div className="relative z-10 px-6 pt-5 flex items-center justify-between gap-3">
                  <div
                    className={`w-11 h-11 rounded-2xl flex items-center justify-center backdrop-blur-md border transition-colors ${
                      isActive
                        ? 'bg-[#5CACA0] text-[#132A43] border-[#5CACA0]'
                        : 'bg-[#132A43]/70 text-[#F2F0E8] border-[#F2F0E8]/20 group-hover:border-[#5CACA0]'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>

                  {isActive ? (
                    <motion.div
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.15 }}
                      className="flex items-center gap-2"
                    >
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0B1B2D]/75 backdrop-blur-md border border-[#F2F0E8]/15 text-[11px] font-semibold text-[#F2F0E8]">
                        <MapPin className="w-3 h-3 text-[#5CACA0]" />
                        {service.locationNote}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0B1B2D]/75 backdrop-blur-md border border-[#F2F0E8]/15 text-[11px] font-semibold text-[#F2F0E8]">
                        <Clock className="w-3 h-3 text-[#CD7548]" />
                        {service.schedule}
                      </span>
                    </motion.div>
                  ) : (
                    <span className="text-xs font-mono font-bold text-[#5CACA0] tracking-widest">
                      {service.number}
                    </span>
                  )}
                </div>

                {/* Bottom Content: Collapsed vs Expanded */}
                <div className="relative z-10 p-6 mt-auto">
                  {isActive ? (
                    <motion.div
                      key={`expanded-${service.id}`}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, delay: 0.12 }}
                      className="space-y-4 max-w-xl"
                    >
                      <div>
                        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0B1B2D]/85 backdrop-blur-md border border-[#5CACA0]/45 text-[11px] font-bold uppercase tracking-[0.2em] text-[#F2F0E8] shadow-sm">
                          <span className="text-[#5CACA0]">{service.number}</span>
                          <span className="w-1 h-1 rounded-full bg-[#5CACA0]" aria-hidden="true" />
                          <span>{service.subtitle}</span>
                        </span>
                        <h3 className="text-3xl xl:text-4xl font-bold text-[#F2F0E8] mt-2.5 drop-shadow-[0_2px_10px_rgba(11,27,45,0.6)]">
                          {service.title}
                        </h3>
                      </div>

                      <p className="text-sm text-[#F2F0E8]/85 leading-relaxed">
                        {service.description}
                      </p>

                      <div className="flex flex-wrap gap-2 pt-1">
                        {service.highlights.map((item) => (
                          <span
                            key={item}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F2F0E8]/10 backdrop-blur-md border border-[#F2F0E8]/15 text-xs font-medium text-[#F2F0E8]"
                          >
                            <Check className="w-3.5 h-3.5 text-[#5CACA0] shrink-0" />
                            {item}
                          </span>
                        ))}
                      </div>

                      <div className="pt-2">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleAction(service.ctaAction);
                          }}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#CD7548] hover:bg-[#B25E34] text-[#F2F0E8] text-xs font-bold tracking-wide transition-colors shadow-lg cursor-pointer"
                        >
                          {service.ctaLabel}
                          <ArrowUpRight className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    <div className="flex flex-col items-center justify-end h-full pb-2">
                      <span className="writing-vertical rotate-180 text-lg font-bold tracking-wide text-[#F2F0E8] group-hover:text-[#5CACA0] transition-colors">
                        {service.title}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* MOBILE / TABLET: Interactive Card Showcase */}
        <div className="lg:hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeService.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
              className="rounded-3xl overflow-hidden bg-[#132A43] text-[#F2F0E8] shadow-2xl border border-[#132A43]/15"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={activeService.image}
                  alt={activeService.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#132A43] via-transparent to-transparent" />
                <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#132A43]/85 backdrop-blur-md text-[11px] font-bold text-[#5CACA0] border border-[#5CACA0]/30">
                  {activeService.number} · {activeService.locationNote}
                </span>
              </div>

              <div className="h-1.5 w-full lambrin-accent" />

              <div className="p-6 space-y-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#5CACA0]">
                    {activeService.subtitle}
                  </p>
                  <h3 className="text-2xl font-bold mt-1">{activeService.title}</h3>
                </div>

                <p className="text-sm text-[#F2F0E8]/80 leading-relaxed">
                  {activeService.description}
                </p>

                <p className="inline-flex items-center gap-2 text-xs text-[#F2F0E8]/75">
                  <Clock className="w-3.5 h-3.5 text-[#CD7548]" />
                  {activeService.schedule}
                </p>

                <ul className="space-y-1.5 pt-1">
                  {activeService.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-xs text-[#F2F0E8]/85"
                    >
                      <Check className="w-3.5 h-3.5 text-[#5CACA0] shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => handleAction(activeService.ctaAction)}
                  className="w-full py-3 rounded-full bg-[#CD7548] hover:bg-[#B25E34] text-[#F2F0E8] text-xs font-bold tracking-wide flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  {activeService.ctaLabel}
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Brochure Signature 4-Service Architectural Icon Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3.5"
        >
          {BROCHURE_SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.id];
            const isActive = service.id === activeId;
            return (
              <button
                key={`strip-${service.id}`}
                type="button"
                onClick={() => setActiveId(service.id)}
                className={`text-left rounded-2xl p-4 border transition-all cursor-pointer flex items-center gap-3.5 ${
                  isActive
                    ? 'bg-[#132A43] text-[#F2F0E8] border-[#132A43] shadow-lg'
                    : 'bg-[#F9F8F4] text-[#132A43] border-[#132A43]/10 hover:border-[#5CACA0]'
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                    isActive
                      ? 'bg-[#5CACA0]/20 text-[#5CACA0]'
                      : 'bg-[#F2F0E8] text-[#132A43]'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold truncate">{service.title}</p>
                  <p
                    className={`text-[11px] truncate ${
                      isActive ? 'text-[#F2F0E8]/70' : 'text-[#132A43]/60'
                    }`}
                  >
                    {service.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
