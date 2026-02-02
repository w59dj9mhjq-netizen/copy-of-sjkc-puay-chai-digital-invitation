
import React from 'react';
import { motion } from 'framer-motion';
import { Easing } from '../constants';

interface Page2Props {
  onNext: () => void;
  onPrev: () => void;
}

const InfoPod: React.FC<{ label: string; value: string; delay: number }> = ({ label, value, delay }) => (
  <motion.div
    initial={{ x: -100, opacity: 0 }}
    animate={{ x: 0, opacity: 1 }}
    transition={{ delay, duration: 1.5, ease: Easing }}
    className="flex flex-col items-start p-8 bg-white/5 border-l border-white/20 rounded-r-lg w-full max-w-sm mb-6"
  >
    <span className="text-[#00FFFF] text-xs font-bold uppercase tracking-widest mb-2">{label}</span>
    <span className="text-2xl font-playfair text-white/90">{value}</span>
  </motion.div>
);

export const Page2: React.FC<Page2Props> = ({ onNext, onPrev }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full px-8 relative">
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        transition={{ duration: 2 }}
        className="w-full flex flex-col items-center"
      >
        <h2 className="text-white/40 uppercase tracking-[0.3em] mb-12 text-sm">Butiran Mesyuarat</h2>
        
        <div className="space-y-4 w-full flex flex-col items-center">
          <InfoPod label="Lokasi" value="BILIK MESYUARAT" delay={0.8} />
          <InfoPod label="Tarikh" value="10.02.2026" delay={1.6} />
          <InfoPod label="Masa" value="1:15 pm" delay={2.4} />
        </div>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 4, duration: 1.5, ease: Easing }}
          onClick={onNext}
          className="mt-16 px-12 py-4 bg-transparent border border-[#00FFFF] text-[#00FFFF] hover:bg-[#00FFFF]/10 transition-colors"
        >
          LIHAT AGENDA
        </motion.button>
      </motion.div>

      {/* Back button */}
      <button 
        onClick={onPrev}
        className="absolute top-10 left-10 text-white/30 hover:text-white/80 transition-colors text-sm uppercase tracking-widest"
      >
        Kembali
      </button>
    </div>
  );
};
