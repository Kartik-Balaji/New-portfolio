"use client";

import { forwardRef } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface FlowHoverButtonProps {
  className?: string;
  icon?: React.ReactNode;
  children?: React.ReactNode;
  onClick?: () => void;
}

const FlowHoverButton = forwardRef<HTMLButtonElement, FlowHoverButtonProps>(
  ({ className, icon, children, onClick }, ref) => {
    return (
      <motion.button
        ref={ref}
        type="button"
        onClick={onClick}
        className={cn(
          "group relative px-6 py-3 font-medium text-white transition-all duration-300",
          className
        )}
        whileHover="hover"
        whileTap={{ scale: 0.95 }}
      >
        <div className="absolute inset-0 rounded-full bg-white/10 backdrop-blur-sm border border-white/20" />
        <div className="absolute inset-0 overflow-hidden rounded-full">
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-white/20 via-white/10 to-transparent"
            initial={{ x: "-100%" }}
            variants={{
              hover: {
                x: "100%",
                transition: {
                  duration: 0.6,
                  ease: "easeInOut",
                },
              },
            }}
          />
          <motion.div
            className="absolute inset-0 opacity-0 group-hover:opacity-100"
            initial={{ opacity: 0 }}
            variants={{
              hover: {
                opacity: 1,
                transition: { duration: 0.3 },
              },
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-white/10 to-transparent" />
          </motion.div>
        </div>
        <span className="relative z-10 flex items-center justify-center gap-2">
          {icon && <span className="w-5 h-5">{icon}</span>}
          {children}
        </span>
      </motion.button>
    );
  }
);

FlowHoverButton.displayName = "FlowHoverButton";

export { FlowHoverButton };
