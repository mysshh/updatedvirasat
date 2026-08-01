import { useState } from "react";
import { PageTransition } from "../motion/PageTransition";
import { PersonalMuseum } from "./PersonalMuseum";
import { KnowledgePassport } from "./KnowledgePassport";

export const YourMuseum = () => {
  const [tab, setTab] = useState<'museum' | 'passport'>('museum');
  return (
    <PageTransition>
      <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
        <div className="flex gap-8 mb-12 border-b border-warmSand">
            <button onClick={() => setTab('museum')} className={`pb-4 ${tab === 'museum' ? 'border-b-2 border-bronze' : ''}`}>My Museum</button>
            <button onClick={() => setTab('passport')} className={`pb-4 ${tab === 'passport' ? 'border-b-2 border-bronze' : ''}`}>Passport</button>
        </div>
        {tab === 'museum' ? <PersonalMuseum /> : <KnowledgePassport />}
      </div>
    </PageTransition>
  );
};
