"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Folder, User, Mail, Layers } from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
  Icon: React.ReactNode;
}

const navItems: NavItem[] = [
  {
    label: "About",
    href: "#about",
    Icon: <User className="w-4 h-4" />,
  },
  {
    label: "Projects",
    href: "#projects",
    Icon: <Folder className="w-4 h-4" />,
  },
  {
    label: "Skills",
    href: "#skills",
    Icon: <Layers className="w-4 h-4" />,
  },
  {
    label: "Contact",
    href: "#contact",
    Icon: <Mail className="w-4 h-4" />,
  },
];

interface RevealNavItemProps {
  item: NavItem;
  index: number;
}

function RevealNavItem({ item, index }: RevealNavItemProps) {
  const handleClick = () => {
    const element = document.querySelector(item.href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{
        duration: 0.3,
        delay: index * 0.05,
      }}
    >
      <button
        onClick={handleClick}
        className="flex items-center gap-2 px-6 py-3 text-sm font-medium text-black hover:text-black transition-all hover:scale-105 rounded-full border border-gray-300"
      >
        {item.Icon}
        <span>{item.label}</span>
      </button>
    </motion.div>
  );
}

export default function FloatingNav() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="fixed top-8 right-8 z-50">
      <motion.button
        onClick={toggleMenu}
        className="w-12 h-12 rounded-full bg-black flex items-center justify-center shadow-2xl transition-all hover:scale-110 active:scale-95"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <motion.div
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{
            duration: 0.3,
            ease: "easeInOut",
            type: "spring",
            stiffness: 300,
            damping: 20,
          }}
        >
          <Plus className="w-6 h-6 text-white" />
        </motion.div>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -20, filter: "blur(10px)" }}
            transition={{
              duration: 0.4,
              type: "spring",
              stiffness: 300,
              damping: 25,
              delay: 0.1,
            }}
            className="absolute top-14 right-0 mt-2"
          >
            <div className="flex flex-col items-end gap-2 bg-white/90 backdrop-blur-xl p-2 rounded-2xl shadow-xl">
              {navItems.map((item, index) => (
                <RevealNavItem key={item.label} item={item} index={index} />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}