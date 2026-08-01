import { motion } from "motion/react";
import React from "react";

interface AmbientFloatProps {
  children: React.ReactNode;
  amplitude?: number;
  duration?: number;
}

export const AmbientFloat = ({ children, amplitude = 10, duration = 4 }: AmbientFloatProps) => {
  return (
    <motion.div
      animate={{ y: [0, -amplitude, 0] }}
      transition={{ duration, repeat: Infinity, ease: "easeInOut" }}
    >
      {children}
    </motion.div>
  );
};
