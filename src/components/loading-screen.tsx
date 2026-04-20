"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CpuArchitecture } from "@/components/ui/cpu-architecture";

interface LoadingScreenProps {
  onComplete: () => void;
  duration?: number;
}

export default function LoadingScreen({ onComplete, duration = 10000 }: LoadingScreenProps) {
  const [phase, setPhase] = useState<"boot" | "speeding" | "circle" | "complete">("boot");
  const hasCompleted = useRef(false);

  useEffect(() => {
    if (hasCompleted.current) return;
    hasCompleted.current = true;

    const bootTimer = setTimeout(() => {
      setPhase("speeding");
    }, 3000);

    const circleTimer = setTimeout(() => {
      setPhase("circle");
    }, 8000);

    const completeTimer = setTimeout(() => {
      setPhase("complete");
      onComplete();
    }, duration);

    return () => {
      clearTimeout(bootTimer);
      clearTimeout(circleTimer);
      clearTimeout(completeTimer);
    };
  }, [duration, onComplete]);

  return (
    <AnimatePresence>
      {phase !== "complete" && (
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: phase === "circle" ? 0 : 1 }}
          transition={{ duration: phase === "circle" ? 0.5 : 0 }}
          className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden bg-black"
        >
          {(phase === "boot" || phase === "speeding") && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ 
                opacity: phase === "speeding" ? [0.6, 1, 0.6, 1] : 1, 
                scale: phase === "speeding" ? 1.3 : 1 
              }}
              transition={{ 
                duration: phase === "speeding" ? 0.2 : 0.5,
                opacity: { duration: 0.3 }
              }}
              className="w-96 h-48"
            >
              <CpuArchitecture
                width="100%"
                height="100%"
                text="START"
                showCpuConnections={true}
                animateText={true}
                animateLines={true}
                animateMarkers={true}
              />
            </motion.div>
          )}

          {phase === "circle" && (
            <motion.div
              initial={{ scale: 0, opacity: 1 }}
              animate={{ scale: 80, opacity: 1 }}
              transition={{ duration: 1.8, ease: "easeInOut" }}
              className="absolute bg-black rounded-full"
              style={{ width: "100vw", height: "100vh" }}
            />
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}