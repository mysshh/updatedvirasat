import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Upload, FileText, Mic, BookOpen, Image as ImageIcon, File } from "lucide-react";
import { CTAButton } from "../ui/CTAButton";
import { SectionHeading } from "../ui/SectionHeading";

export const PreserveUploader = () => {
  const [file, setFile] = useState<File | null>(null);
  const [step, setStep] = useState(0); // 0: upload, 1: processing, 2: complete

  const tabs = [
    { name: "Story", icon: BookOpen },
    { name: "Voice", icon: Mic },
    { name: "Recipe", icon: FileText },
    { name: "Image", icon: ImageIcon },
    { name: "Doc", icon: File },
  ];

  return (
    <div className="max-w-3xl mx-auto">
      <SectionHeading title="Preserve a Tradition" subtitle="Upload stories, recipes, voice recordings, or images" />
      
      <div className="flex gap-2 mb-8">
        {tabs.map((tab) => (
          <button key={tab.name} className="flex items-center gap-2 px-4 py-2 bg-warmSand rounded-full text-charcoal/70">
            <tab.icon size={16} /> {tab.name}
          </button>
        ))}
      </div>

      <div className="border-2 border-dashed border-clay rounded-lg p-12 text-center hover:bg-terracotta/5 transition-colors">
        <Upload className="mx-auto mb-4 text-bronze" size={48} />
        <p className="text-charcoal">Drag and drop or click to browse</p>
      </div>

      <div className="mt-8">
        <CTAButton variant="primary" onClick={() => setStep(1)}>Begin Preservation</CTAButton>
      </div>

      {step > 0 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-12 space-y-4">
          {["Uploading", "AI Processing", "Ready for Review"].map((s, i) => (
            <div key={s} className="flex items-center gap-4">
              <div className={`w-8 h-8 rounded-full ${step > i ? 'bg-deepForest' : 'bg-warmSand'}`} />
              <p>{s}</p>
            </div>
          ))}
        </motion.div>
      )}
    </div>
  );
};
