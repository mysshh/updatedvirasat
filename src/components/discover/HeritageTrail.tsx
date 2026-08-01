import { motion } from 'motion/react';
import { SectionWrapper } from './SectionWrapper';

export default function HeritageTrail() {
  return (
    <SectionWrapper className="py-24">
      <div className="relative rounded-card overflow-hidden h-[500px] flex items-center">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1517760444937-f6397edc019d?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 p-16 text-white max-w-2xl">
          <span className="text-sm tracking-widest uppercase text-gold">Featured Heritage Trail</span>
          <h2 className="text-5xl font-serif mt-4">The Silk Route Echoes</h2>
          <p className="text-lg mt-6 opacity-90">14 Days • 8 Cities • 24 Discoveries • Audio Guided</p>
          <button className="mt-10 px-8 py-4 bg-terracotta text-white rounded-full text-xs font-bold uppercase tracking-widest hover:bg-forest transition-colors">
            Begin Journey
          </button>
        </div>
      </div>
    </SectionWrapper>
  );
}
