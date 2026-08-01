import { motion } from "motion/react";
import { FadeIn } from "../motion/FadeIn";
import { ParallaxImage } from "../motion/ParallaxImage";

interface DailyDiscoveryProps {
  discovery: {
    title: string;
    subtitle: string;
    image: string;
    body: string;
    layout: string;
  };
}

export const DailyDiscovery = ({ discovery }: DailyDiscoveryProps) => {
  if (discovery.layout === 'split-left') {
    return (
      <section className="grid grid-cols-2 h-screen items-center p-12">
        <ParallaxImage src={discovery.image} alt={discovery.title} />
        <FadeIn direction="left">
          <div className="pl-12">
            <h2 className="font-display text-5xl mb-4">{discovery.title}</h2>
            <p className="text-terracotta mb-6">{discovery.subtitle}</p>
            <p className="text-charcoal leading-relaxed">{discovery.body}</p>
          </div>
        </FadeIn>
      </section>
    );
  }
  // Simplified for other layouts for now
  return <div className="p-12 text-center">{discovery.title} (Other layout)</div>;
};
