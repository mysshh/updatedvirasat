import { motion } from "motion/react";

interface TrailCardProps {
  title: string;
  duration: string;
  description: string;
  progress: number;
}

export const TrailCard = ({ title, duration, description, progress }: TrailCardProps) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="bg-deep-forest text-ivory p-6 rounded-lg shadow-sm"
  >
    <h4 className="font-display text-2xl mb-2">{title}</h4>
    <p className="text-bronze mb-4">{duration}</p>
    <p className="text-sm opacity-80 mb-6">{description}</p>
    <div className="h-1 bg-charcoal rounded-full overflow-hidden">
      <div className="h-full bg-bronze" style={{ width: `${progress}%` }} />
    </div>
  </motion.div>
);
