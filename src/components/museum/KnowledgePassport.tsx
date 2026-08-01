import { SectionHeading } from "../ui/SectionHeading";
import { motion } from "motion/react";

export const KnowledgePassport = () => {
  const regions = ['Ladakh', 'Kerala', 'Nagaland', 'Kutch', 'Meghalaya', 'Andaman'];
  
  return (
    <div className="max-w-4xl mx-auto space-y-12">
      <SectionHeading title="Knowledge Passport" />
      
      <div className="bg-deepForest text-ivory p-8 rounded-lg shadow-lg mb-12">
        <h2 className="font-display text-4xl mb-8">Passport Holder</h2>
        <div className="grid grid-cols-4 gap-8">
            {['Regions', 'Plants', 'Recipes', 'Stamps'].map(stat => (
                <div key={stat}>
                    <p className="text-4xl text-bronze">12</p>
                    <p className="text-sm opacity-70">{stat}</p>
                </div>
            ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-8">
        {regions.map((region, i) => (
            <motion.div key={region} whileHover={{ rotate: 5 }} className={`aspect-square border-2 ${i < 2 ? 'border-bronze' : 'border-clay/30'} flex items-center justify-center`}>
                <span className={i < 2 ? 'text-charcoal' : 'text-charcoal/30'}>{region}</span>
            </motion.div>
        ))}
      </div>
    </div>
  );
};
