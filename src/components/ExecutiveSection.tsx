import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Briefcase,
  Wifi,
  MonitorPlay,
  Coffee,
  Users,
  Check,
  ArrowRight,
  Building2,
} from 'lucide-react';

export interface CorporateQuotePayload {
  format: string;
  attendees: number;
  includeCoffeeBreak: boolean;
  estimatedTotal: number;
}

interface ExecutiveSectionProps {
  onRequestCorporateQuote: (payload: CorporateQuotePayload) => void;
}

const FORMATS = [
  { id: 'junta', label: 'Junta Ejecutiva (4 hrs)', basePrice: 3200, perPerson: 180 },
  { id: 'jornada', label: 'Jornada Completa (8 hrs)', basePrice: 5400, perPerson: 240 },
  { id: 'desayuno', label: 'Desayuno de Negocios', basePrice: 2800, perPerson: 310 },
];

export const ExecutiveSection: React.FC<ExecutiveSectionProps> = ({
  onRequestCorporateQuote,
}) => {
  const [selectedFormat, setSelectedFormat] = useState(FORMATS[0]);
  const [attendees, setAttendees] = useState(12);
  const [includeCoffeeBreak, setIncludeCoffeeBreak] = useState(true);

  const coffeeCost = includeCoffeeBreak ? attendees * 165 : 0;
  const estimatedTotal =
    selectedFormat.basePrice + attendees * selectedFormat.perPerson + coffeeCost;

  return (
    <section id="ejecutivo" className="relative py-24 sm:py-28 bg-[#F9F8F4] overflow-hidden scroll-mt-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left: Boardroom Photography + Catalog Material Preview */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-6 space-y-5"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-[#132A43]/10">
              <img
                src="/images/boardroom-executive.jpg"
                alt="Sala de Juntas 2026 de Hotel Jaragua con mesa rectangular de madera, sillas ejecutivas azul marino y muro de lambrín"
                className="w-full aspect-[4/3] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#132A43]/80 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-[#F2F0E8]">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#0B1B2D]/85 backdrop-blur-md border border-[#5CACA0]/45 text-[10px] font-bold uppercase tracking-[0.2em] text-[#F2F0E8] mb-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#5CACA0]" aria-hidden="true" />
                    Carácter Ejecutivo
                  </span>
                  <p className="text-lg font-bold">Sala de Reuniones Costa de Oro</p>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#F2F0E8]/15 backdrop-blur-md text-xs font-semibold border border-[#F2F0E8]/20">
                  Hasta 24 personas
                </span>
              </div>
            </div>

            {/* Key Corporate Features */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { icon: Wifi, title: 'Fibra Gigabit', sub: 'Red dedicada' },
                { icon: MonitorPlay, title: 'Pantalla 4K', sub: 'Video-conferencia' },
                { icon: Coffee, title: 'Coffee Break', sub: 'Café de Coatepec' },
                { icon: Building2, title: 'A 5 min WTC', sub: 'Zona ejecutiva' },
              ].map((feat) => {
                const Icon = feat.icon;
                return (
                  <div
                    key={feat.title}
                    className="rounded-2xl bg-[#F2F0E8] border border-[#132A43]/10 p-3.5"
                  >
                    <Icon className="w-4 h-4 text-[#CD7548] mb-2" />
                    <p className="text-xs font-bold text-[#132A43]">{feat.title}</p>
                    <p className="text-[11px] text-[#132A43]/65">{feat.sub}</p>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Right: Editorial Copy + Interactive Corporate Configurator */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-6 space-y-6"
          >
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="h-[1px] w-10 bg-[#132A43]" />
                <span className="text-xs font-bold tracking-[0.24em] uppercase text-[#5CACA0]">
                  Sala de Reuniones & Negocios
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#132A43] leading-[1.12]">
                El espacio ideal para{' '}
                <span className="font-[var(--font-editorial)] italic font-medium text-[#CD7548]">
                  decisiones importantes
                </span>{' '}
                en Veracruz
              </h2>
              <p className="mt-3 text-base text-[#132A43]/75 leading-relaxed">
                Equipada con mesa rectangular de madera con conectividad integrada, sillas
                ejecutivas ergonómicas en azul marino, acústica con lambrín y servicio directo del
                Restaurante Jaragua. También contamos con tarifas convenio para empresas.
              </p>
            </div>

            {/* Interactive Configurator Card */}
            <div className="rounded-3xl bg-[#F2F0E8] border border-[#132A43]/12 p-6 shadow-lg space-y-5">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#132A43]">
                  <Briefcase className="w-4 h-4 text-[#5CACA0]" />
                  Cotizador rápido de reunión
                </span>
                <span className="text-[11px] font-semibold text-[#5CACA0]">Estimado en vivo</span>
              </div>

              {/* Format selection */}
              <div className="grid sm:grid-cols-3 gap-2">
                {FORMATS.map((fmt) => {
                  const active = selectedFormat.id === fmt.id;
                  return (
                    <button
                      key={fmt.id}
                      type="button"
                      onClick={() => setSelectedFormat(fmt)}
                      className={`px-3 py-2.5 rounded-xl text-left text-xs font-semibold border transition-all cursor-pointer ${
                        active
                          ? 'bg-[#132A43] text-[#F2F0E8] border-[#132A43] shadow-md'
                          : 'bg-white text-[#132A43]/80 border-[#132A43]/12 hover:border-[#5CACA0]'
                      }`}
                    >
                      {fmt.label}
                    </button>
                  );
                })}
              </div>

              {/* Attendees slider */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold text-[#132A43]">
                  <span className="flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-[#5CACA0]" />
                    Número de asistentes
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#132A43] text-[#F2F0E8] tabular-nums">
                    {attendees} personas
                  </span>
                </div>
                <input
                  type="range"
                  min={4}
                  max={24}
                  step={2}
                  value={attendees}
                  onChange={(e) => setAttendees(Number(e.target.value))}
                  aria-label="Número de asistentes"
                  className="w-full accent-[#CD7548] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-[#132A43]/50 tabular-nums">
                  <span>4</span>
                  <span>12</span>
                  <span>24</span>
                </div>
              </div>

              {/* Coffee break toggle */}
              <button
                type="button"
                onClick={() => setIncludeCoffeeBreak((prev) => !prev)}
                className={`w-full flex items-center justify-between p-3.5 rounded-2xl border transition-colors cursor-pointer ${
                  includeCoffeeBreak
                    ? 'bg-[#5CACA0]/12 border-[#5CACA0]'
                    : 'bg-white border-[#132A43]/12'
                }`}
              >
                <div className="text-left">
                  <p className="text-xs font-bold text-[#132A43]">
                    Incluir Coffee Break Continuo Jaragua
                  </p>
                  <p className="text-[11px] text-[#132A43]/65">
                    Café de altura de Coatepec, pan dulce veracruzano, fruta y aguas frescas
                  </p>
                </div>
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors shrink-0 ${
                    includeCoffeeBreak
                      ? 'bg-[#5CACA0] text-[#132A43]'
                      : 'bg-[#E6E2D5] text-transparent'
                  }`}
                >
                  <Check className="w-3.5 h-3.5" />
                </div>
              </button>

              {/* Total & Submit */}
              <div className="pt-4 border-t border-[#132A43]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.18em] text-[#132A43]/60 block">
                    Inversión estimada
                  </span>
                  <p className="text-2xl font-bold text-[#132A43] tabular-nums">
                    ${estimatedTotal.toLocaleString('es-MX')}{' '}
                    <span className="text-xs font-medium text-[#132A43]/60">MXN + IVA</span>
                  </p>
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  type="button"
                  onClick={() =>
                    onRequestCorporateQuote({
                      format: selectedFormat.label,
                      attendees,
                      includeCoffeeBreak,
                      estimatedTotal,
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#CD7548] hover:bg-[#B25E34] text-[#F2F0E8] font-bold text-xs sm:text-sm tracking-wide shadow-md transition-colors cursor-pointer"
                >
                  Solicitar cotización formal
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
