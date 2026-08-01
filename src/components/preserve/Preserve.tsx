import { useState } from "react";
import { motion } from "motion/react";
import { PreserveUploader } from "./PreserveUploader";
import { FamilyArchive } from "./FamilyArchive";
import { PageTransition } from "../motion/PageTransition";

export const Preserve = () => {
  const [tab, setTab] = useState<'new' | 'archive'>('new');
  return (
    <PageTransition>
      <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
        <div className="flex gap-8 mb-12 border-b border-warmSand">
            <button onClick={() => setTab('new')} className={`pb-4 ${tab === 'new' ? 'border-b-2 border-bronze' : ''}`}>Preserve New</button>
            <button onClick={() => setTab('archive')} className={`pb-4 ${tab === 'archive' ? 'border-b-2 border-bronze' : ''}`}>Family Archive</button>
        </div>
        {tab === 'new' ? <PreserveUploader /> : <FamilyArchive />}
      </div>
    </PageTransition>
  );
};
