import { SectionHeading } from "./ui/SectionHeading";
import { DailyDiscovery } from "./discover/DailyDiscovery";
import { discoveries } from "../data/discoveries";
import { EditorialCard } from "./ui/EditorialCard";

export const Discover = () => {
  return (
    <div className="pt-32">
        {/* Today's Discovery */}
        <DailyDiscovery discovery={discoveries[0]} />

        {/* Continue Journey */}
        <section className="px-12 py-24">
            <SectionHeading title="Continue Your Journey" />
            <div className="grid grid-cols-2 gap-8">
                <EditorialCard title="Card 1" image="https://picsum.photos/seed/1/800/600" size="large" />
                <EditorialCard title="Card 2" image="https://picsum.photos/seed/2/800/600" size="medium" />
            </div>
        </section>
        
        {/* Rare Traditions, Heritage, Science, Guardian - to be added */}
    </div>
  );
};
