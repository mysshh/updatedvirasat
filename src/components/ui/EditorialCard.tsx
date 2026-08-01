import { motion } from "motion/react";
import { FadeIn } from "../motion/FadeIn";
import { tokens } from "../../styles/design-tokens";

interface EditorialCardProps {
  image: string;
  title: string;
  subtitle?: string;
  description?: string;
  layout?: 'horizontal' | 'vertical' | 'overlay';
  size?: 'small' | 'medium' | 'large';
}

export const EditorialCard = ({ image, title, subtitle, description, layout = 'vertical', size = 'medium' }: EditorialCardProps) => {
  const sizeClasses = {
    small: "h-[300px]",
    medium: "h-[450px]",
    large: "h-[600px]",
  };

  return (
    <FadeIn>
      <motion.div
        whileHover={{ y: -4 }}
        className={`group relative bg-ivory overflow-hidden rounded-[8px] shadow-sm hover:shadow-md transition-shadow ${layout === 'horizontal' ? 'flex' : ''}`}
      >
        <div className={`overflow-hidden ${layout === 'horizontal' ? 'w-[55%]' : 'w-full'} ${sizeClasses[size]}`}>
          <img src={image} alt={title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
        </div>
        
        <div className={`p-[32px] ${layout === 'horizontal' ? 'w-[45%] flex flex-col justify-center' : ''}`}>
          {subtitle && <p className="text-bronze text-[14px] uppercase tracking-wider mb-2">{subtitle}</p>}
          <h3 className="font-display text-[24px] text-charcoal mb-4">{title}</h3>
          {description && <p className="text-[16px] text-charcoal opacity-80 leading-relaxed">{description}</p>}
        </div>
      </motion.div>
    </FadeIn>
  );
};
