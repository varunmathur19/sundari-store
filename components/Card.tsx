"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  hoverable?: boolean;
}

export default function Card({ children, className = "", onClick, hoverable = true }: CardProps) {
  const content = (
    <div
      className={`
        relative bg-white rounded-2xl overflow-hidden shadow-sm border border-lotus-border/50
        transition-all duration-400 ease-out
        ${hoverable ? "hover:shadow-lg hover:shadow-lotus-pink/20 hover:border-lotus-pink" : ""}
        ${className}
      `}
      onClick={onClick}
    >
      {children}
    </div>
  );

  if (hoverable) {
    return (
      <motion.div
        whileHover={{ scale: 1.02, y: -4 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="h-full"
      >
        {content}
      </motion.div>
    );
  }

  return <div className="h-full">{content}</div>;
}
