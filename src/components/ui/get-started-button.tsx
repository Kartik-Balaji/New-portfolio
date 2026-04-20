"use client";

import { useState, useRef, useCallback } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface GetStartedButtonProps {
  className?: string;
}

export function GetStartedButton({ className }: GetStartedButtonProps) {
  const [hovered, setHovered] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleClick = () => {
    const aboutSection = document.getElementById("about");
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className={`relative inline-flex ${className}`}>
      <motion.button
        ref={buttonRef}
        onClick={handleClick}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="relative px-8 py-3 bg-white text-black font-semibold rounded-full overflow-hidden group"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <span className="relative z-10 flex items-center gap-2">
          Explore Work
          <motion.span
            animate={{ x: hovered ? 5 : 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            ↓
          </motion.span>
        </span>
        
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-gray-100 to-gray-200"
          initial={{ x: "-100%" }}
          animate={{ x: hovered ? 0 : "-100%" }}
          transition={{ duration: 0.3 }}
        />
      </motion.button>
    </div>
  );
}
