import React from "react";
import { motion, AnimatePresence } from "framer-motion";

const Preloader = ({ isLoading }) => {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0c0c0c]"
        >
          <div className="text-center">
            <motion.div
              className="w-16 h-16 border-4 border-[#c9ab81] border-t-transparent rounded-full mx-auto mb-4"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            />
            <motion.p
              className="text-4xl    text-[#c9ab81] tracking-[0.4em]"
              animate={{
                backgroundImage: [
                  "linear-gradient(90deg, transparent 0%, transparent 16.66%, #c9ab81 33.33%, #c9ab81 50%, transparent 66.66%, transparent 75%)",
                  "linear-gradient(90deg, transparent 33.33%, transparent 50%, #c9ab81 66.66%, #c9ab81 83.33%, transparent 100%, transparent 116.66%)",
                ],
                backgroundPosition: ["0% 0%", "200% 0%"],
              }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              style={{
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              SAV
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
