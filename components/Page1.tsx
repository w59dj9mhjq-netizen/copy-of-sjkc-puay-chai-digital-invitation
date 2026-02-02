
import React from 'react';
import { motion } from 'framer-motion';
import { Easing, LOGO_URL } from '../constants';

interface Page1Props {
  onNext: () => void;
}

export const Page1: React.FC<Page1Props> = ({ onNext }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full px-6 text-center">
      {/* Logo Reveal */}
      <motion.div
        initial={{ opacity: 0, filter: 'blur(10px)' }}
        animate={{ opacity: 1, filter: 'blur(0px)' }}
        transition={{ duration: 2.5, ease: Easing }}
        className="relative mb-16"
      >
        <div className="absolute inset-0 bg-white/20 blur-3xl rounded-full scale-125"></div>
        <img
          src={LOGO_URL}
          alt="SJKC PUAY CHAI"
          className="relative w-40 h-40 object-contain rounded-full border-2 border-white/10"
        />
      </motion.div>

      {/* Typography: JEMPUTAN RASMI */}
      <motion.div
        initial={{ letterSpacing: '0.1em', opacity: 0 }}
        animate={{ letterSpacing: '0.4em', opacity: 1 }}
        transition={{ delay: 1, duration: 2, ease: Easing }}
        className="text-white/60 font-light uppercase text-sm mb-4"
      >
        JEMPUTAN RASMI
      </motion.div>

      {/* Masked Slide-Up Text */}
      <div className="overflow-hidden mb-12">
        <motion.h1
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          transition={{ delay: 2, duration: 1.8, ease: Easing }}
          className="text-4xl md:text-5xl font-playfair font-semibold leading-tight tracking-wide"
        >
          Mesyuarat Ketua Unit<br />Kokurikulum
        </motion.h1>
      </div>

      {/* Button Reveal */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4, duration: 1.5, ease: Easing }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onNext}
        className="mt-12 px-10 py-4 bg-[#00FFFF] text-[#000080] font-semibold rounded-sm border border-white/40 tracking-widest shadow-lg shadow-[#00FFFF]/20"
      >
        LIHAT MAKLUMAT
      </motion.button>

      {/* Subtle Floating Persistence */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
        className="absolute bottom-10 text-white/20 text-xs"
      >
        Scroll Down or Click Button
      </motion.div>
    </div>
  );
};
