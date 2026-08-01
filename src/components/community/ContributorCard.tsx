import { Check, Award } from "lucide-react";
import { motion } from "motion/react";

interface ContributorCardProps {
  name: string;
  avatar: string;
  region: string;
  contributions: number;
  specialty: string;
  verified?: boolean;
}

export const ContributorCard = ({ name, avatar, region, contributions, specialty, verified }: ContributorCardProps) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="bg-white p-6 rounded-lg shadow-sm border border-warmSand flex items-center gap-4"
  >
    <img src={avatar} alt={name} className="w-16 h-16 rounded-full object-cover" />
    <div className="flex-1">
      <div className="flex items-center gap-2">
        <h4 className="font-display text-lg">{name}</h4>
        {verified && <Check size={16} className="text-bronze" />}
      </div>
      <p className="text-sm text-charcoal/70">{region} • {specialty}</p>
    </div>
    <div className="text-center">
      <Award size={20} className="text-mutedGold mx-auto" />
      <span className="text-xs font-bold">{contributions}</span>
    </div>
  </motion.div>
);
