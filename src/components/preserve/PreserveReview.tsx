import { motion } from "motion/react";
import { CTAButton } from "../ui/CTAButton";
import { SectionHeading } from "../ui/SectionHeading";

export const PreserveReview = ({ onSave }: { onSave: () => void }) => {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-2xl mx-auto space-y-6">
      <SectionHeading title="Review & Refine" subtitle="AI-generated metadata for your tradition" />
      <div className="space-y-4">
        <input className="w-full p-4 border rounded" defaultValue="The Lost Recipe of Kashmiri Rogan Josh" />
        <textarea className="w-full p-4 border rounded" defaultValue="A deep-red lamb curry with Persian origins..." />
      </div>
      <div className="flex gap-4">
        <CTAButton variant="primary" onClick={onSave}>Save to Museum</CTAButton>
        <CTAButton variant="secondary">Edit Further</CTAButton>
      </div>
    </motion.div>
  );
};
