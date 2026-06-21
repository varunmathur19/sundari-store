"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface SecondaryButtonProps {
  children: ReactNode;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

export default function SecondaryButton({
  children,
  onClick,
  className = "",
  type = "button",
  disabled = false,
}: SecondaryButtonProps) {
  return (
    <motion.button
      whileHover={disabled ? {} : { scale: 1.03, y: -2 }}
      whileTap={disabled ? {} : { scale: 0.98 }}
      onClick={onClick}
      type={type}
      disabled={disabled}
      className={`
        px-8 py-3 rounded-2xl font-semibold transition-all
        bg-white text-lotus-text-primary border-2 border-lotus-border
        hover:border-lotus-pink/40 hover:text-lotus-pink
        hover:shadow-xl hover:shadow-lotus-pink/10
        disabled:opacity-50 disabled:cursor-not-allowed
        ${className}
      `}
    >
      {children}
    </motion.button>
  );
}
