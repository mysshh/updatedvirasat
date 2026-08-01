import { SectionWrapper } from './SectionWrapper';

const recs = ["The Art of Indigo", "Himalayan Herbs", "Lost City Whispers"];

export default function CuratorRecommendations() {
  return (
    <SectionWrapper>
      <h2 className="text-4xl font-serif text-charcoal mb-10">Curator Recommendations</h2>
      <div className="flex gap-6 overflow-x-auto pb-4">
        {recs.map((r, i) => (
          <div key={i} className="min-w-[300px] h-64 bg-sand rounded-card p-8 flex flex-col justify-end">
            <h3 className="text-xl font-serif">{r}</h3>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
