import { motion } from 'motion/react';
import { Leaf, Palette, BookOpen, Atom, Music, Utensils } from 'lucide-react';
import { SectionWrapper } from './SectionWrapper';

const journeys = [
  { title: "Healing Nature", icon: Leaf, desc: "Botanical wisdom." },
  { title: "Forgotten Crafts", icon: Palette, desc: "Artisan secrets." },
  { title: "Living Stories", icon: BookOpen, desc: "Ancient tales." },
  { title: "Ancient Science", icon: Atom, desc: "Cosmic knowledge." },
  { title: "Music & Oral", icon: Music, desc: "Rhythmic echoes." },
  { title: "Food Heritage", icon: Utensils, desc: "Ancestral flavors." },
];

export default function ChooseJourney() {
  return (
    <SectionWrapper>
      <h2 className="text-4xl font-serif text-charcoal mb-12">Choose Your Journey</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        {journeys.map((j, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -10 }}
            className="group cursor-pointer bg-sand p-8 rounded-card h-64 flex flex-col justify-between transition-all hover:bg-forest hover:text-white"
          >
            <j.icon className="w-10 h-10 text-bronze group-hover:text-gold transition-colors" />
            <div>
              <h3 className="text-xl font-serif">{j.title}</h3>
              <p className="opacity-70 text-sm mt-1">{j.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
