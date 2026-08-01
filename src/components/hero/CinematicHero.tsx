import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";
import { regions } from "../../data/regions";
import { CTAButton } from "../ui/CTAButton";
import { ParticleField } from "../motion/ParticleField";

export const CinematicHero = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % regions.length);
    }, 20000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden bg-charcoal">
      <AnimatePresence mode="wait">
        <motion.img
          key={regions[index].id}
          src={regions[index].image}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 2 }}
          className="absolute inset-0 w-full h-full object-cover"
        />
      </AnimatePresence>
      
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-charcoal/10 to-transparent" />
      <ParticleField />

      <div className="absolute inset-0 flex flex-col items-center justify-center text-center z-20 px-6">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="font-display text-[72px] text-ivory mb-4 tracking-[-0.02em]">VIRASAT</h1>
          <p className="font-body text-[20px] text-ivory/90 mb-8">Preserving Humanity's Wisdom</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <CTAButton variant="primary" href="#map">Enter the Living Museum</CTAButton>
            <CTAButton variant="secondary" href="/discover">Explore Today's Discovery</CTAButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
