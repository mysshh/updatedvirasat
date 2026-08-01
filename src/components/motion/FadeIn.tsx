import { motion, Variants } from "motion/react";
import React from "react";
import { tokens } from "../../styles/design-tokens";

interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
  duration?: number;
}

const getDirectionVariants = (dir: string): Variants => {
  const distance = 30;
  const axes = { up: { y: distance }, down: { y: -distance }, left: { x: distance }, right: { x: -distance } };
  const axis = axes[dir as keyof typeof axes] || { y: distance };
  
  return {
    hidden: { opacity: 0, ...axis },
    visible: { opacity: 1, x: 0, y: 0 },
  };
};

export const FadeIn = ({ children, delay = 0, direction = 'up', duration = tokens.animation.durations.page }: FadeInProps) => {
  return (
    <motion.div
      variants={getDirectionVariants(direction)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration, delay, ease: tokens.animation.defaultEase }}
    >
      {children}
    </motion.div>
  );
};
