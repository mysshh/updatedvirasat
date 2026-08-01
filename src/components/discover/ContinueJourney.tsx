import { SectionWrapper } from './SectionWrapper';

export default function ContinueJourney() {
  return (
    <SectionWrapper>
       <div className="bg-sand p-12 rounded-card text-center">
          <h2 className="text-3xl font-serif">Continue Your Journey</h2>
          <p className="mt-4 text-charcoal/70">It seems your journey is just beginning. Explore a heritage trail to start your collection.</p>
          <button className="mt-8 px-8 py-3 bg-white border border-charcoal/20 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-forest hover:text-white transition-all">Explore Trails</button>
       </div>
    </SectionWrapper>
  );
}
