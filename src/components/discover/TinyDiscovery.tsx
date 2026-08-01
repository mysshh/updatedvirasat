import { SectionWrapper } from './SectionWrapper';

export default function TinyDiscovery() {
  return (
    <SectionWrapper>
      <div className="bg-forest text-white p-12 rounded-card text-center">
        <span className="text-gold tracking-widest uppercase text-xs">Today's Tiny Discovery</span>
        <h2 className="text-4xl font-serif mt-6">Did you know?</h2>
        <p className="mt-4 text-white/80 max-w-xl mx-auto">The 'Dabu' printing technique uses a resist paste made of mud, wheat powder, and gum, allowing artisans to create intricate patterns by dyeing only the exposed areas.</p>
      </div>
    </SectionWrapper>
  );
}
