import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HeartHandshake, Award, Star, Quote } from 'lucide-react';
import { BRAND_VALUES, GUEST_REVIEWS } from '../data/hotelData';
import { WavePattern } from './WavePattern';

export const StoryValuesSection: React.FC = () => {
  const [activeValueIndex, setActiveValueIndex] = useState(0);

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
          <div className="relative bg-[#F2F0E8] text-[#132A43] px-6 sm:px-12 lg:px-16 py-20 sm:py-24 flex flex-col justify-center overflow-hidden">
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
            </div>
          </div>
        </div>
      </section>

      {/* REAL GUEST REVIEWS STRIP (hoteljaragua.com.mx) */}
      <section className="relative py-20 bg-[#F2F0E8] border-t border-[#132A43]/10">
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
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F9F8F4] border border-[#132A43]/10 text-xs font-semibold text-[#132A43] self-start md:self-auto">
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
                className="rounded-3xl bg-[#F9F8F4] border border-[#132A43]/10 p-6 flex flex-col justify-between gap-5 shadow-sm hover:shadow-md transition-shadow"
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
    </>
  );
};
