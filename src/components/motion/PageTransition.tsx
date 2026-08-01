import { motion } from "motion/react";
import React from "react";
import { tokens } from "../../styles/design-tokens";

interface PageTransitionProps {
  children: React.ReactNode;
}

export const PageTransition = ({ children }: PageTransitionProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: tokens.animation.durations.page, ease: tokens.animation.defaultEase }}
    >
      {children}
    </motion.div>
  );
};
