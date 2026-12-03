import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HeartHandshake, Sparkles, Layers, Award, Star, Quote } from 'lucide-react';
import { BRAND_VALUES, CATALOG_PIECES, CatalogPiece, GUEST_REVIEWS } from '../data/hotelData';
import { WavePattern } from './WavePattern';

const AREAS: Array<'Todos' | CatalogPiece['area']> = [
  'Todos',
  'Recepción',
  'Sala de Juntas',
  'Restaurante',
  'Materiales',
];

const COLOR_SWATCHES = [
  { hex: '#132A43', name: 'Azul Marino', role: 'Elegancia ejecutiva' },
  { hex: '#5CACA0', name: 'Verde Palmera', role: 'Frescura tropical' },
  { hex: '#CD7548', name: 'Madera Lambrín', role: 'Calidez artesanal' },
  { hex: '#F2F0E8', name: 'Arena Crema', role: 'Luminosidad costera' },
];

export const StoryValuesSection: React.FC = () => {
  const [selectedArea, setSelectedArea] = useState<'Todos' | CatalogPiece['area']>('Todos');
  const [activeValueIndex, setActiveValueIndex] = useState(0);

  const filteredPieces =
    selectedArea === 'Todos'
      ? CATALOG_PIECES
      : CATALOG_PIECES.filter((p) => p.area === selectedArea);

  return (
    <>
      {/* PART A: VALORES, MISIÓN Y VISIÓN — Echoing Manual de Identidad p.3 */}
      <section id="esencia" className="relative overflow-hidden scroll-mt-20">
        <div className="grid lg:grid-cols-2">
          {/* Left Navy Half: VALORES */}
          <div className="relative bg-[#132A43] text-[#F2F0E8] px-6 sm:px-12 lg:px-16 py-20 sm:py-24 overflow-hidden">
            <WavePattern
              variant="negative"
              className="absolute bottom-0 left-0 w-full h-72 opacity-60"
            />
            <div className="relative z-10 max-w-xl ml-auto space-y-8">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="h-[1px] w-10 bg-[#5CACA0]" />
                  <span className="text-xs font-bold tracking-[0.24em] uppercase text-[#5CACA0]">
                    Nuestra Esencia · Desde 1981
                  </span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#5CACA0]">
                  VALORES
                </h2>
                <div className="h-[1px] w-full bg-[#F2F0E8]/20 mt-4" />
              </div>

              <div className="space-y-4 text-sm sm:text-base text-[#F2F0E8]/85 leading-relaxed">
                <p>
                  El <strong className="text-[#F2F0E8]">Hotel Jaragua</strong> entiende la
                  hospitalidad como una forma de generar vínculos, ofreciendo un trato cercano y
                  humano que distingue cada estancia. Su tradición familiar y sus raíces
                  veracruzanas son el fundamento de su compromiso con quienes lo visitan.
                </p>
                <p>
                  Su filosofía de servicio se basa en el bienestar de sus huéspedes y colaboradores,
                  cultivando relaciones de confianza y preservando la esencia que lo caracteriza
                  desde <strong className="text-[#5CACA0]">1981</strong>.
                </p>
              </div>

              {/* Interactive 5 Brand Values */}
              <div className="space-y-2.5 pt-2">
                {BRAND_VALUES.map((val, idx) => {
                  const active = idx === activeValueIndex;
                  return (
                    <button
                      key={val.title}
                      type="button"
                      onClick={() => setActiveValueIndex(idx)}
                      className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                        active
                          ? 'bg-[#F2F0E8]/12 border-[#5CACA0]/60 shadow-lg'
                          : 'bg-[#F2F0E8]/4 border-[#F2F0E8]/10 hover:bg-[#F2F0E8]/8'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="flex items-center gap-2.5 font-bold text-sm sm:text-base text-[#F2F0E8]">
                          <HeartHandshake
                            className={`w-4 h-4 ${active ? 'text-[#5CACA0]' : 'text-[#CD7548]'}`}
                          />
                          {val.title}
                        </span>
                        <span className="text-[11px] font-mono text-[#5CACA0]">0{idx + 1}</span>
                      </div>
                      <AnimatePresence initial={false}>
                        {active && (
                          <motion.p
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.25 }}
                            className="text-xs sm:text-sm text-[#F2F0E8]/75 mt-2 leading-relaxed overflow-hidden"
                          >
                            {val.description}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Cream Half: MISIÓN & VISIÓN */}
          <div className="relative bg-[#F2F0E8] text-[#132A43] px-6 sm:px-12 lg:px-16 py-20 sm:py-24 flex flex-col justify-between overflow-hidden">
            <WavePattern
              variant="positive"
              flip
              className="absolute top-0 right-0 w-full h-64 opacity-45"
            />
            <div className="relative z-10 max-w-xl mr-auto space-y-10">
              {/* Misión */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55 }}
                className="space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#5CACA0]">
                    MISIÓN
                  </h3>
                  <Award className="w-6 h-6 text-[#CD7548]" />
                </div>
                <div className="h-[1px] w-full bg-[#132A43]/20" />
                <p className="text-base text-[#132A43]/80 leading-relaxed">
                  Brindar una experiencia de hospedaje que combine comodidad, calidez y atención
                  personalizada, tanto para quienes viajan por placer como por negocios. Ofrecer un
                  servicio cercano y de calidad que refleje nuestra tradición familiar y la esencia
                  de la hospitalidad veracruzana.
                </p>
              </motion.div>

              {/* Visión */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: 0.1 }}
                className="space-y-4"
              >
                <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#5CACA0]">
                  VISIÓN
                </h3>
                <div className="h-[1px] w-full bg-[#132A43]/20" />
                <p className="text-base text-[#132A43]/80 leading-relaxed">
                  Consolidarnos como un referente de hospitalidad en Veracruz, reconocidos por la
                  calidad de nuestro servicio, la confianza de nuestros huéspedes y nuestra
                  capacidad de evolucionar sin perder la esencia familiar que nos distingue desde
                  1981.
                </p>
              </motion.div>

              {/* Official Identity Palette Strip */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: 0.2 }}
                className="pt-4"
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#132A43]/60 mb-3">
                  Armonía cromática de nuestros espacios 2026
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {COLOR_SWATCHES.map((swatch) => (
                    <div
                      key={swatch.hex}
                      className="rounded-2xl bg-[#F9F8F4] border border-[#132A43]/10 p-2.5 shadow-sm"
                    >
                      <div
                        className="h-10 rounded-xl border border-[#132A43]/10 mb-2"
                        style={{ backgroundColor: swatch.hex }}
                      />
                      <p className="text-xs font-bold text-[#132A43]">{swatch.name}</p>
                      <p className="text-[10px] text-[#132A43]/60">{swatch.role}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* REAL GUEST REVIEWS STRIP (hoteljaragua.com.mx) */}
      <section className="relative py-20 bg-[#F9F8F4] border-t border-[#132A43]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
          >
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="h-[1px] w-10 bg-[#132A43]" />
                <span className="text-xs font-bold tracking-[0.24em] uppercase text-[#5CACA0]">
                  Opiniones Verificadas
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#132A43]">
                Lo que dicen quienes nos{' '}
                <span className="font-[var(--font-editorial)] italic font-medium text-[#CD7548]">
                  eligen en Veracruz
                </span>
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F2F0E8] border border-[#132A43]/10 text-xs font-semibold text-[#132A43] self-start md:self-auto">
              <div className="flex items-center gap-0.5 text-[#CD7548]">
                {[0, 1, 2, 3, 4].map((s) => (
                  <Star key={s} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
              <span>Más de 40 años de tradición familiar</span>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {GUEST_REVIEWS.map((review, idx) => (
              <motion.blockquote
                key={review.author}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="rounded-3xl bg-[#F2F0E8] border border-[#132A43]/10 p-6 flex flex-col justify-between gap-5 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="space-y-3">
                  <Quote className="w-6 h-6 text-[#5CACA0]/70" />
                  <p className="text-sm text-[#132A43]/80 leading-relaxed">
                    “{review.quote}”
                  </p>
                </div>
                <footer className="pt-3 border-t border-[#132A43]/10 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-bold text-[#132A43]">{review.author}</p>
                    <p className="text-[11px] text-[#132A43]/60">{review.context}</p>
                  </div>
                  <div className="flex items-center gap-0.5 text-[#CD7548]">
                    {[0, 1, 2, 3, 4].map((s) => (
                      <Star key={s} className="w-3 h-3 fill-current" />
                    ))}
                  </div>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* PART B: ARQUITECTURA & MOBILIARIO 2026 — Official Catalog Showcase */}
      <section id="diseno" className="relative py-24 sm:py-28 bg-[#F2F0E8] border-t border-[#132A43]/10 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="h-[1px] w-10 bg-[#132A43]" />
                <span className="text-xs font-bold tracking-[0.24em] uppercase text-[#5CACA0]">
                  Diseño Interior & Mobiliario 2026
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#132A43] leading-[1.1]">
                Cada detalle pensado para{' '}
                <span className="font-[var(--font-editorial)] italic font-medium text-[#CD7548]">
                  recibirte en armonía
                </span>
              </h2>
              <p className="mt-3 text-base text-[#132A43]/75 leading-relaxed">
                Conoce la renovación arquitectónica y de mobiliario de Hotel Jaragua: lambrín
                vertical en tono madera, tapicerías en azul marino y texturas tejidas creadas para
                cada espacio.
              </p>
            </motion.div>

            {/* Area Filter */}
            <div className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-full bg-[#E6E2D5]/80 border border-[#132A43]/10 self-start lg:self-auto">
              {AREAS.map((area) => {
                const active = selectedArea === area;
                return (
                  <button
                    key={area}
                    type="button"
                    onClick={() => setSelectedArea(area)}
                    className={`relative px-3.5 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                      active ? 'text-[#F2F0E8]' : 'text-[#132A43]/70 hover:text-[#132A43]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="catalog-filter-pill"
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-[#132A43]"
                      />
                    )}
                    <span className="relative z-10">{area}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Official Catalog Pieces Grid */}
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredPieces.map((piece, idx) => (
                <motion.article
                  layout
                  key={piece.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: Math.min(idx * 0.05, 0.25) }}
                  className="group rounded-3xl overflow-hidden bg-[#F9F8F4] border border-[#132A43]/10 shadow-sm hover:shadow-xl transition-shadow duration-500 flex flex-col"
                >
                  <div className="relative aspect-[4/3] bg-[#F2F0E8] p-4 overflow-hidden flex items-center justify-center">
                    <img
                      src={piece.image}
                      alt={piece.title}
                      loading="lazy"
                      className="w-full h-full object-contain mix-blend-multiply transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.18em] bg-[#132A43]/90 text-[#F2F0E8]">
                      <Layers className="w-3 h-3 text-[#5CACA0]" />
                      {piece.area}
                    </span>
                  </div>
                  <div className="p-5 flex flex-col flex-1 justify-between space-y-4">
                    <div>
                      <h3 className="text-lg font-bold text-[#132A43] group-hover:text-[#CD7548] transition-colors">
                        {piece.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#132A43]/72 mt-1.5 leading-relaxed">
                        {piece.description}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[#132A43]/8">
                      {piece.materials.map((mat) => (
                        <span
                          key={mat}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#F2F0E8] text-[#132A43]/80 border border-[#132A43]/10"
                        >
                          <Sparkles className="w-2.5 h-2.5 text-[#5CACA0]" />
                          {mat}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </>
  );
};
