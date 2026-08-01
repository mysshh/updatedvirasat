import { KnowledgeExplorer } from './explore/KnowledgeExplorer';
import { SectionHeading } from './ui/SectionHeading';
import { PageTransition } from './motion/PageTransition';

export const Explore = () => {
  return (
    <PageTransition>
      <div className="pt-32 pb-24">
        <div className="px-6 max-w-7xl mx-auto">
          <SectionHeading title="Knowledge Explorer" subtitle="Converse with experts across time and tradition" />
          <KnowledgeExplorer />
        </div>
      </div>
    </PageTransition>
  );
};
