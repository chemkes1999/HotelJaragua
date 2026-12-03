import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, Waves, Trees, UtensilsCrossed, Briefcase } from 'lucide-react';
import { WavePattern } from './WavePattern';
import { BrandMark } from './BrandMark';

interface WelcomeEditorialSectionProps {
  onOpenBooking: () => void;
}

const MARQUEE_ITEMS = [
  'Alberca & Palapa',
  'Restaurante Jaragua',
  'Áreas Verdes',
  'Sala de Reuniones',
  'Costa de Oro · Veracruz',
  'Hospitalidad desde 1981',
];

const QUICK_PILLARS = [
  { icon: Waves, label: 'Alberca', target: '#espacios' },
  { icon: UtensilsCrossed, label: 'Restaurante', target: '#restaurante' },
  { icon: Trees, label: 'Áreas verdes', target: '#espacios' },
  { icon: Briefcase, label: 'Sala de reuniones', target: '#ejecutivo' },
];

export const WelcomeEditorialSection: React.FC<WelcomeEditorialSectionProps> = ({
  onOpenBooking,
}) => {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // Subtle editorial parallax offsets
  const floatCardY = useTransform(scrollYProgress, [0, 1], [48, -42]);
  const stampY = useTransform(scrollYProgress, [0, 1], [-26, 26]);
  const mainImageY = useTransform(scrollYProgress, [0, 1], [-14, 18]);

  return (
    <section
      ref={containerRef}
      id="bienvenida"
      className="relative bg-[#132A43] text-[#F2F0E8] overflow-hidden"
    >
      {/* Continuous Editorial Typographic Marquee */}
      <div className="relative z-20 border-y border-[#F2F0E8]/12 bg-[#0B1B2D] py-3.5 overflow-hidden select-none">
        <div className="animate-marquee flex items-center">
          {[0, 1].map((loopIndex) => (
            <div key={loopIndex} className="flex items-center shrink-0">
              {MARQUEE_ITEMS.map((item) => (
                <div
                  key={`${loopIndex}-${item}`}
                  className="flex items-center gap-6 px-6 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.26em] text-[#F2F0E8]/80 whitespace-nowrap"
                >
                  <span>{item}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#5CACA0]" aria-hidden="true" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Organic Wave Background */}
      <WavePattern
        variant="negative"
        flip
        className="absolute top-14 left-0 w-[680px] h-[360px] opacity-45"
      />
      <WavePattern
        variant="negative"
        className="absolute bottom-0 right-0 w-[720px] h-[340px] opacity-55"
      />

      {/* Editorial Split Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Narrative Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 space-y-7"
          >
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-10 bg-[#5CACA0]" />
              <span className="text-xs font-bold tracking-[0.26em] uppercase text-[#5CACA0]">
                Bienvenida Jaragua
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.07] text-[#F2F0E8]">
              Un espacio para{' '}
              <br className="sm:hidden" aria-hidden="true" />
              <span className="font-[var(--font-editorial)] italic font-medium text-[#5CACA0]">
                sentirse bienvenido
              </span>
            </h2>

            <p className="text-base text-[#F2F0E8]/80 leading-relaxed">
              Cada detalle de nuestra renovación combina la serenidad de la costa veracruzana con
              la calidez de una casa que recibe viajeros desde <strong className="text-[#F2F0E8]">1981</strong>.
              Madera natural, textiles en azul marino y jardines abiertos que invitan a bajar el
              ritmo desde el primer saludo.
            </p>

            {/* Quick Brochure Pillars */}
            <div className="grid grid-cols-2 gap-2.5 pt-1">
              {QUICK_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <a
                    key={pillar.label}
                    href={pillar.target}
                    className="group flex items-center justify-between gap-2 px-4 py-3 rounded-2xl bg-[#F2F0E8]/6 hover:bg-[#F2F0E8]/12 border border-[#F2F0E8]/12 hover:border-[#5CACA0]/50 transition-all"
                  >
                    <span className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-[#F2F0E8]">
                      <Icon className="w-4 h-4 text-[#5CACA0]" />
                      {pillar.label}
                    </span>
                    <ArrowDownRight className="w-3.5 h-3.5 text-[#F2F0E8]/45 group-hover:text-[#CD7548] group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-all" />
                  </a>
                );
              })}
            </div>

            {/* Key Metrics Strip */}
            <div className="grid grid-cols-3 gap-4 pt-5 border-t border-[#F2F0E8]/14">
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-[#5CACA0] tabular-nums">45+</p>
                <p className="text-[11px] text-[#F2F0E8]/70 mt-0.5">Años en Veracruz</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-[#CD7548] tabular-nums">51</p>
                <p className="text-[11px] text-[#F2F0E8]/70 mt-0.5">Habitaciones & Suites</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-[#F2F0E8] tabular-nums">2 min</p>
                <p className="text-[11px] text-[#F2F0E8]/70 mt-0.5">Playa Costa de Oro</p>
              </div>
            </div>

            <div className="pt-1">
              <button
                type="button"
                onClick={onOpenBooking}
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#CD7548] hover:bg-[#B25E34] text-[#F2F0E8] text-xs sm:text-sm font-bold tracking-wide transition-colors shadow-lg shadow-[#0B1B2D]/35 cursor-pointer"
              >
                Planear mi estancia en Veracruz
              </button>
            </div>
          </motion.div>

          {/* Right Column: Scroll-Linked Staggered Editorial Collage */}
          <div className="lg:col-span-7 relative py-4 lg:py-8">
            <div className="relative max-w-2xl mx-auto">
              {/* Primary Brochure-Inspired Curved Frame: Lobby Welcome */}
              <motion.div
                style={{ y: mainImageY }}
                className="relative rounded-[2.25rem] sm:rounded-tl-[5.5rem] sm:rounded-tr-[2rem] sm:rounded-bl-[2rem] sm:rounded-br-[5.5rem] overflow-hidden border border-[#F2F0E8]/18 shadow-[0_30px_80px_rgba(6,16,28,0.6)] bg-[#0B1B2D]"
              >
                <img
                  src="/images/real/fachada-boulevard.jpg"
                  alt="Fachada real de Hotel Jaragua sobre Boulevard Adolfo Ruiz Cortines en Boca del Río, Veracruz"
                  loading="lazy"
                  className="w-full aspect-[4/3] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1B2D]/85 via-[#0B1B2D]/20 to-transparent" />
                <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between gap-4">
                  <div>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#0B1B2D]/85 backdrop-blur-md border border-[#5CACA0]/45 text-[10px] font-bold uppercase tracking-[0.2em] text-[#F2F0E8] mb-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#5CACA0]" aria-hidden="true" />
                      Blvd. Adolfo Ruiz Cortines 2000
                    </span>
                    <p className="text-sm sm:text-base font-semibold text-[#F2F0E8]">
                      Ubicación inmejorable en el corazón de Boca del Río, Veracruz
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Floating Secondary Parallax Card: Tropical Gardens */}
              <motion.div
                style={{ y: floatCardY }}
                className="relative sm:absolute sm:-bottom-12 sm:-left-8 mt-5 sm:mt-0 w-full sm:w-[270px] rounded-3xl overflow-hidden border-2 border-[#132A43] bg-[#F2F0E8] text-[#132A43] shadow-2xl"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src="/images/real/alberca-mosaico.jpg"
                    alt="Alberca real con mosaico de palmeras y palapa en Hotel Jaragua"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-3.5 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#5CACA0]">
                      Alberca & Palapa
                    </p>
                    <p className="text-xs font-bold text-[#132A43]">Descanso rodeado de palmeras</p>
                  </div>
                  <span className="w-7 h-7 rounded-full bg-[#132A43] text-[#5CACA0] flex items-center justify-center shrink-0">
                    <Trees className="w-3.5 h-3.5" />
                  </span>
                </div>
              </motion.div>

              {/* Floating Official Symbol Stamp (clean solid #132A43 isolation compliance) */}
              <motion.div
                style={{ y: stampY }}
                className="hidden sm:flex absolute -top-6 -right-4 w-36 rounded-3xl bg-[#132A43] border border-[#5CACA0]/40 p-4 shadow-2xl flex-col items-center text-center gap-2"
              >
                <BrandMark variant="symbol" tone="light" className="w-10 h-10" />
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#5CACA0]">
                  Veracruz
                </p>
                <p className="text-[11px] font-medium text-[#F2F0E8]/80 leading-tight">
                  Tradición familiar desde 1981
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
