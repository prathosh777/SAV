import React from "react";
import { motion, AnimatePresence } from "framer-motion";

const Preloader = ({ isLoading }) => {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0a0a0a]"
        >
          <div className="absolute inset-0 opacity-5">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <pattern id="dots" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1" fill="#c9ab81"/>
              </pattern>
              <rect width="100%" height="100%" fill="url(#dots)" />
            </svg>
          </div>

          <div className="text-center relative z-10">
            <div className="relative w-32 h-32 mx-auto mb-8">
              <motion.div
                className="absolute inset-0 border-2 border-[#c9ab81] rounded-full"
                style={{
                  borderTopColor: 'transparent',
                  borderRightColor: 'transparent',
                }}
                animate={{ rotate: 360 }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
              />
              
              <motion.div
                className="absolute inset-3 border-2 border-[#c9ab81]/40 rounded-full"
                style={{
                  borderBottomColor: 'transparent',
                  borderLeftColor: 'transparent',
                }}
                animate={{ rotate: -360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              />

              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                animate={{ 
                  scale: [1, 1.1, 1],
                  rotate: [0, 180, 360]
                }}
                transition={{ 
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <div className="w-6 h-6 border-2 border-[#c9ab81] rotate-45" />
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h1 className="font-['Forum'] z-50 text-4xl md:text-5xl text-[#c9ab81] mb-2">
                SRI ANNA VENKATESHWARA
              </h1>
              <p className="text-white text-xs tracking-[0.4em] uppercase mb-6">90
                Cloud Kitchen
              </p>

              <div className="flex items-center justify-center gap-2 mb-6">
                <div className="w-2 h-2 border border-[#c9ab81] rotate-45"></div>
                <div className="w-2 h-2 border border-[#c9ab81] rotate-45"></div>
                <div className="w-2 h-2 border border-[#c9ab81] rotate-45"></div>
              </div>

              <motion.p
                className="text-[#9e9e9e] text-sm tracking-[0.3em] uppercase"
                animate={{ 
                  opacity: [0.5, 1, 0.5]
                }}
                transition={{ 
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                Loading ...
              </motion.p>
            </motion.div>
          </div>

        
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;