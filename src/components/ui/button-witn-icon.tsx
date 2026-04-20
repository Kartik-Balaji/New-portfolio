"use client";

import { motion } from "framer-motion";

interface ButtonWithIconProps {
  className?: string;
  children?: React.ReactNode;
}

export default function ButtonWithIcon({ className, children }: ButtonWithIconProps) {
  return (
    <motion.button
      className={`relative inline-flex items-center justify-center px-10 py-5 bg-white text-black font-bold text-xl rounded-full overflow-hidden group ${className}`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <span className="relative z-10 flex items-center gap-3">
        {children || "Let's Collaborate"}
        <motion.span
          animate={{ x: [0, 5, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          →
        </motion.span>
      </span>
      
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-gray-100 to-gray-300"
        initial={{ x: "-100%" }}
        whileHover={{ x: 0 }}
        transition={{ duration: 0.3 }}
      />
    </motion.button>
  );
}
