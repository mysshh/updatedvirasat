import { motion, useInView } from "motion/react";
import { useRef, useEffect, useState } from "react";
import { SectionHeading } from "../ui/SectionHeading";
import { ContributorCard } from "./ContributorCard";
import { CTAButton } from "../ui/CTAButton";

const Stat = ({ label, value }: { label: string; value: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isInView) {
      const duration = 2000;
      const start = performance.now();
      const update = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        setCount(Math.floor(progress * value));
        if (progress < 1) requestAnimationFrame(update);
      };
      requestAnimationFrame(update);
    }
  }, [isInView, value]);

  return (
    <div ref={ref} className="text-center">
      <div className="font-display text-4xl text-ivory mb-2">{count.toLocaleString()}+</div>
      <div className="text-sm text-ivory/80 uppercase tracking-widest">{label}</div>
    </div>
  );
};

export const CommunityHub = () => {
  return (
    <div className="pt-32 pb-24">
      <SectionHeading title="Knowledge Guardians" subtitle="The people preserving humanity's heritage" align="center" />
      
      <section className="bg-deepForest py-16 mb-24">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          <Stat label="Traditions Preserved" value={12400} />
          <Stat label="Voice Recordings" value={3200} />
          <Stat label="Knowledge Guardians" value={890} />
          <Stat label="States Represented" value={28} />
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 mb-24">
        <h3 className="font-display text-3xl mb-12">Featured Guardians</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            <div className="md:col-span-2">
                <ContributorCard name="Ananya Devi" avatar="https://picsum.photos/seed/a/200/200" region="Kerala" contributions={450} specialty="Ayurveda" verified={true} />
            </div>
            <div className="space-y-8">
                <ContributorCard name="Rohan Singh" avatar="https://picsum.photos/seed/b/200/200" region="Ladakh" contributions={320} specialty="Oral History" verified={true} />
                <ContributorCard name="Meena Limbu" avatar="https://picsum.photos/seed/c/200/200" region="Meghalaya" contributions={280} specialty="Weaving" />
            </div>
        </div>
      </section>
      
      <section className="max-w-7xl mx-auto px-6 mb-24">
        <div className="bg-warmSand p-12 rounded-lg text-center">
            <h3 className="font-display text-3xl mb-4">August Mission: Document Monsoon Remedies</h3>
            <div className="h-4 bg-charcoal/10 rounded-full w-full max-w-xl mx-auto mb-6">
                <div className="h-full bg-bronze rounded-full" style={{ width: '65%' }} />
            </div>
            <CTAButton variant="primary">Contribute</CTAButton>
        </div>
      </section>
    </div>
  );
};
