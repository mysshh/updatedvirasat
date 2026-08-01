import { motion } from 'motion/react';

const personas = [
  { name: 'The Botanist', color: 'bg-forest', specialty: 'Classification & Usage' },
  { name: 'Tribal Elder', color: 'bg-terracotta', specialty: 'Stories & Oral Tradition' },
  { name: 'The Historian', color: 'bg-bronze', specialty: 'Timelines & Archives' },
];

export default function Explore() {
  return (
    <div className="bg-ivory min-h-screen pt-24 px-10">
      <h1 className="text-5xl font-serif text-charcoal mb-16">Knowledge Explorer</h1>
      <p className="text-xl text-charcoal/70 mb-12 max-w-2xl font-light">Interact with specialized experts to uncover the depths of traditional knowledge.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {personas.map((persona) => (
          <motion.div 
            key={persona.name}
            whileHover={{ y: -10 }}
            className="bg-white p-8 rounded-card border border-gray-100 shadow-sm cursor-pointer"
          >
            <div className={`w-16 h-16 ${persona.color} rounded-full mb-6`} />
            <h3 className="text-2xl font-serif text-charcoal">{persona.name}</h3>
            <p className="text-sm uppercase tracking-widest text-bronze mt-2 mb-6">{persona.specialty}</p>
            <button className="text-sm font-bold text-terracotta hover:underline">Start Conversation</button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
