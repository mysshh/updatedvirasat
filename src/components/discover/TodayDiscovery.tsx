import { motion } from 'motion/react';
import { SectionWrapper } from './SectionWrapper';

export default function TodayDiscovery() {
  return (
    <SectionWrapper>
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <div className="rounded-card overflow-hidden h-[400px]">
           <img src="https://images.unsplash.com/photo-1570778970845-a764d26279f6?auto=format&fit=crop&q=80&w=1000" alt="Discovery" className="w-full h-full object-cover" />
        </div>
        <div>
          <span className="text-bronze tracking-widest uppercase text-xs">Today's Discovery</span>
          <h2 className="text-5xl font-serif text-charcoal mt-4">The Whispering Sands of Kutch</h2>
          <p className="text-lg text-charcoal/80 mt-6 leading-relaxed">
            "The desert doesn't just hold secrets; it archives them in the weave of its fabrics." — Curator Meera Desai.
          </p>
          <button className="mt-8 text-terracotta font-semibold hover:text-forest transition-colors">Continue Reading →</button>
        </div>
      </div>
    </SectionWrapper>
  );
}
