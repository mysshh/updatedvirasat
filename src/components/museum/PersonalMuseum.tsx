import { SectionHeading } from "../ui/SectionHeading";
import { EditorialCard } from "../ui/EditorialCard";

export const PersonalMuseum = () => {
  return (
    <div className="space-y-12">
      <SectionHeading title="Your Museum" subtitle="A personal gallery of discoveries" />
      <div className="flex gap-4">
        {['Discoveries', 'Recipes', 'Plants', 'Conversations', 'Voice', 'Family'].map(tab => (
            <button key={tab} className="px-4 py-2 bg-warmSand rounded-full">{tab}</button>
        ))}
      </div>
      <div className="columns-3 gap-6 space-y-6">
        <EditorialCard title="Ashwagandha Discovery" image="https://picsum.photos/seed/1/400/600" />
        <EditorialCard title="Kashmiri Rogan Josh" image="https://picsum.photos/seed/2/400/500" />
      </div>
    </div>
  );
};
