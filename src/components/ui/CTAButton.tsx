import { motion } from "motion/react";
import React from "react";

interface CTAButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  onClick?: () => void;
  href?: string;
}

export const CTAButton = ({ children, variant = 'primary', onClick, href }: CTAButtonProps) => {
  const baseClasses = "px-8 py-4 rounded-[4px] font-medium transition-colors inline-block";
  const variants = {
    primary: "bg-terracotta text-ivory hover:bg-bronze",
    secondary: "border-2 border-charcoal text-charcoal hover:bg-charcoal hover:text-ivory",
    ghost: "text-charcoal underline underline-offset-4",
  };

  const content = (
    <motion.button
      whileHover={{ y: variant === 'primary' ? -2 : 0 }}
      whileTap={{ scale: 0.98 }}
      className={`${baseClasses} ${variants[variant]}`}
      onClick={onClick}
    >
      {children}
    </motion.button>
  );

  return href ? <a href={href}>{content}</a> : content;
};
