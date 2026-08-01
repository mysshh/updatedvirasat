import { motion } from 'motion/react';
import { ReactNode } from 'react';

interface Props {
  children: ReactNode;
  className?: string;
}

export function SectionWrapper({ children, className = "" }: Props) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`max-w-7xl mx-auto px-6 md:px-10 py-16 ${className}`}
    >
      {children}
    </motion.section>
  );
}
