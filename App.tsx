
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Page1 } from './components/Page1';
import { Page2 } from './components/Page2';
import { Page3 } from './components/Page3';
import { Page4 } from './components/Page4';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1);

  const nextPage = () => setCurrentPage((prev) => Math.min(prev + 1, 4));
  const prevPage = () => setCurrentPage((prev) => Math.max(prev - 1, 1));

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-[#000080] to-[#1a1a1a]">
      <AnimatePresence mode="wait">
        {currentPage === 1 && (
          <motion.div
            key="page1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2, ease: [0.4, 0, 0.2, 1] }}
            className="w-full h-full"
          >
            <Page1 onNext={nextPage} />
          </motion.div>
        )}

        {currentPage === 2 && (
          <motion.div
            key="page2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2, ease: [0.4, 0, 0.2, 1] }}
            className="w-full h-full"
          >
            <Page2 onNext={nextPage} onPrev={prevPage} />
          </motion.div>
        )}

        {currentPage === 3 && (
          <motion.div
            key="page3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2, ease: [0.4, 0, 0.2, 1] }}
            className="w-full h-full"
          >
            <Page3 onNext={nextPage} onPrev={prevPage} />
          </motion.div>
        )}

        {currentPage === 4 && (
          <motion.div
            key="page4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2, ease: [0.4, 0, 0.2, 1] }}
            className="w-full h-full"
          >
            <Page4 onPrev={prevPage} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
