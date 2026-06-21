"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface PrimaryButtonProps {
  children: ReactNode;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

export default function PrimaryButton({
  children,
  onClick,
  className = "",
  type = "button",
  disabled = false,
}: PrimaryButtonProps) {
  return (
    <motion.button
      whileHover={disabled ? {} : { scale: 1.03, filter: "brightness(1.05)" }}
      whileTap={disabled ? {} : { scale: 0.97 }}
      onClick={onClick}
      type={type}
      disabled={disabled}
      className={`
        px-8 py-3 rounded-2xl font-medium text-white transition-all
        bg-gradient-to-r from-lotus-pink to-lotus-accent
        shadow-md hover:shadow-lg hover:shadow-lotus-pink/30
        disabled:opacity-50 disabled:cursor-not-allowed
        ${className}
      `}
    >
      {children}
    </motion.button>
  );
}
