import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { regions } from "../../data/regions";
import { SectionHeading } from "../ui/SectionHeading";
import { X } from "lucide-react";

export const InteractiveMap = () => {
  const [selected, setSelected] = useState<typeof regions[0] | null>(null);

  return (
    <section id="map" className="py-24 bg-warm-sand relative overflow-hidden">
      <SectionHeading title="Explore by Region" subtitle="Hover to discover traditions across India" align="center" />
      
      <div className="relative w-full max-w-[800px] h-[600px] mx-auto">
        <svg viewBox="0 0 100 100" className="w-full h-full opacity-30">
            <path d="M50 10 L80 40 L70 80 L30 80 L20 40 Z" fill="#CC7722" />
        </svg>
        {regions.map(region => (
          <motion.button
            key={region.id}
            className="absolute w-4 h-4 rounded-full bg-terracotta border-2 border-ivory shadow-sm z-20"
            style={{ left: `${region.coordinates.x}%`, top: `${region.coordinates.y}%` }}
            whileHover={{ scale: 1.5, boxShadow: "0 0 10px #C67B5C" }}
            onClick={() => setSelected(region)}
          />
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-ivory shadow-lg z-50 p-8"
          >
            <button onClick={() => setSelected(null)} className="absolute top-6 right-6"><X /></button>
            <img src={selected.image} className="w-full h-48 object-cover rounded mb-6" alt={selected.name} />
            <h3 className="font-display text-3xl mb-4">{selected.name}</h3>
            <p className="mb-6">{selected.description}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
