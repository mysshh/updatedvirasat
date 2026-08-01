import { motion } from "motion/react";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export const SectionHeading = ({ title, subtitle, align = 'left' }: SectionHeadingProps) => (
  <div className={`mb-16 ${align === 'center' ? 'text-center' : ''}`}>
    <h2 className="text-[48px] text-charcoal mb-4">{title}</h2>
    {subtitle && <p className="text-[16px] text-charcoal opacity-70 mb-6">{subtitle}</p>}
    <div className={`w-[60px] h-[2px] bg-bronze ${align === 'center' ? 'mx-auto' : ''}`} />
  </div>
);
