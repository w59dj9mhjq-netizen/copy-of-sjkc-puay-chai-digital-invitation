
import React from 'react';
import { motion } from 'framer-motion';
import { Easing, AGENDA_ITEMS } from '../constants';

interface Page3Props {
  onNext: () => void;
  onPrev: () => void;
}

export const Page3: React.FC<Page3Props> = ({ onNext, onPrev }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-20 px-8 relative bg-gradient-to-b from-[#1a1a1a] to-[#000080]">
      <div className="max-w-xl w-full">
        <motion.h2 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-white/40 uppercase tracking-[0.5em] mb-16 text-center text-xs"
        >
          Agenda Utama
        </motion.h2>

        <div className="relative pl-10">
          {/* Vertical Timeline Line */}
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: '100%' }}
            transition={{ duration: 3, ease: Easing }}
            className="absolute left-0 top-0 w-px bg-gradient-to-b from-[#D4AF37] to-transparent origin-top"
          />

          <div className="space-y-8">
            {AGENDA_ITEMS.map((item, index) => (
              <motion.div
                key={index}
                initial={{ x: 20, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + index * 0.4, duration: 1.5, ease: Easing }}
                className="relative"
              >
                {/* Timeline Dot */}
                <motion.div 
                   initial={{ scale: 0 }}
                   whileInView={{ scale: 1 }}
                   transition={{ delay: 0.3 + index * 0.4, duration: 0.8 }}
                   className="absolute -left-[44px] top-1.5 w-2 h-2 rounded-full bg-[#D4AF37] shadow-[0_0_10px_#D4AF37]"
                />
                <p className="text-white/80 font-light text-lg">{item}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 4, duration: 2 }}
          className="mt-16 text-center text-white/40 italic font-light text-sm"
        >
          Kehadiran dan kerjasama tuan diucapkan terima kasih
        </motion.div>

        {/* Unignorable Button */}
        <div className="flex justify-center mt-20">
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ 
              opacity: 1, 
              scale: 1,
              y: [0, -8, 0],
              boxShadow: [
                "0 0 15px rgba(0, 255, 255, 0.2)",
                "0 0 35px rgba(0, 255, 255, 0.5)",
                "0 0 15px rgba(0, 255, 255, 0.2)"
              ]
            }}
            transition={{ 
              opacity: { delay: 5, duration: 1.5 },
              scale: { delay: 5, duration: 1.5 },
              y: { repeat: Infinity, duration: 3, ease: "easeInOut" },
              boxShadow: { repeat: Infinity, duration: 2, ease: "easeInOut" }
            }}
            onClick={onNext}
            className="px-16 py-5 bg-[#00FFFF] text-[#000080] font-bold text-lg rounded-sm tracking-[0.2em] uppercase"
          >
            PESANAN PENUTUP
          </motion.button>
        </div>
      </div>

      <button 
        onClick={onPrev}
        className="absolute top-10 left-10 text-white/30 hover:text-white/80 transition-colors text-sm uppercase tracking-widest"
      >
        Kembali
      </button>
    </div>
  );
};
