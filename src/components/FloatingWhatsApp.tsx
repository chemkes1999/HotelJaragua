import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { HOTEL_CONTACT } from '../data/hotelData';

export const FloatingWhatsApp: React.FC = () => {
  const url = `https://wa.me/${HOTEL_CONTACT.whatsappDigits}?text=${encodeURIComponent(
    'Hola Hotel Jaragua, deseo consultar disponibilidad o reservar.',
  )}`;

  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Atención directa por WhatsApp"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.1, type: 'spring', stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-5 right-5 z-40 group flex items-center gap-2.5 pl-4 pr-4 py-3 rounded-full bg-[#132A43] hover:bg-[#5CACA0] text-[#F2F0E8] hover:text-[#132A43] border border-[#5CACA0]/50 shadow-[0_12px_35px_rgba(11,27,45,0.4)] transition-colors"
    >
      <span className="relative flex h-2.5 w-2.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#5CACA0] opacity-75" />
        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#5CACA0] group-hover:bg-[#132A43]" />
      </span>
      <MessageCircle className="w-4 h-4 shrink-0" />
      <span className="hidden sm:inline text-xs font-bold tracking-wide">Concierge WhatsApp</span>
    </motion.a>
  );
};
