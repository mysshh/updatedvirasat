import { motion } from "motion/react";
import { Music, BookOpen, Utensils } from "lucide-react";

const archive = [
  { id: 1, title: "Grandma's Spices", type: 'recipe', date: '2026-07-15' },
  { id: 2, title: "Lullaby from Kerala", type: 'voice', date: '2026-07-20' },
];

export const FamilyArchive = () => (
  <div className="max-w-3xl mx-auto space-y-8">
    <h2 className="font-display text-3xl">Your Family Archive</h2>
    <div className="border-l-2 border-warmSand pl-8 space-y-8">
      {archive.map(item => (
        <motion.div key={item.id} className="relative">
          <div className="absolute -left-[45px] p-2 bg-ivory border-2 border-warmSand rounded-full">
            {item.type === 'recipe' ? <Utensils size={16} /> : <Music size={16} />}
          </div>
          <div className="p-6 bg-white rounded-lg shadow-sm">
            <h4 className="font-bold">{item.title}</h4>
            <p className="text-sm text-charcoal/60">{item.date}</p>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
);
