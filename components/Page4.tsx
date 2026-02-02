
import React from 'react';
import { motion } from 'framer-motion';
import { Easing, LOGO_URL } from '../constants';

interface Page4Props {
  onPrev: () => void;
}

export const Page4: React.FC<Page4Props> = ({ onPrev }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full px-6 text-center bg-gradient-to-b from-[#000080] via-[#1a1a1a] to-[#000000]">
      {/* Hero Logo with Breathing Animation */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ 
          opacity: 1, 
          scale: [0.8, 1, 0.98, 1],
        }}
        transition={{ 
          duration: 3.5, 
          ease: Easing,
          scale: {
            repeat: Infinity,
            duration: 10,
            ease: "easeInOut",
            times: [0, 0.5, 0.8, 1]
          }
        }}
        className="relative mb-24"
      >
        <div className="absolute inset-0 bg-white/5 blur-[120px] rounded-full"></div>
        <img
          src={LOGO_URL}
          alt="SJKC PUAY CHAI"
          className="relative w-64 md:w-80 h-64 md:h-80 object-contain rounded-full shadow-2xl border-4 border-white/5"
        />
      </motion.div>

      {/* The Statement */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 3, duration: 2, ease: Easing }}
        className="max-w-2xl"
      >
        <p className="font-playfair italic font-extralight text-2xl md:text-3xl text-white/90 leading-relaxed mb-4">
          "Mesyuarat berkesan bermula dengan adab dan nilai."
        </p>
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: '40%' }}
          transition={{ delay: 5, duration: 2 }}
          className="h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto mt-8"
        />
      </motion.div>

      {/* Bottom info */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 6, duration: 2 }}
        className="absolute bottom-16 text-white/20 text-[10px] uppercase tracking-[0.4em]"
      >
        SJKC PUAY CHAI &copy; 2026
      </motion.div>

      {/* Navigation */}
      <button 
        onClick={onPrev}
        className="absolute top-10 left-10 text-white/30 hover:text-white/80 transition-colors text-sm uppercase tracking-widest"
      >
        Lihat Semula
      </button>
    </div>
  );
};
