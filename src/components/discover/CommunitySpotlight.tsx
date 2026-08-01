import { SectionWrapper } from './SectionWrapper';

export default function CommunitySpotlight() {
  return (
    <SectionWrapper>
      <div className="border-t border-charcoal/10 pt-16">
        <span className="text-bronze tracking-widest uppercase text-xs">Community Spotlight</span>
        <blockquote className="text-3xl font-serif mt-8 leading-snug">
          "The clay pots in my village aren't just vessels; they are our ancestors' laughter frozen in time."
        </blockquote>
        <p className="mt-6 text-charcoal/70">— Ravi, Artisan from Rajasthan</p>
      </div>
    </SectionWrapper>
  );
}
