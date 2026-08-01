import { motion } from "motion/react";
import React from "react";
import { Persona } from "../../data/personas";
import * as Icons from "lucide-react";
import { CuratorSuggestions } from "./CuratorSuggestions";

interface ExpertResponseProps {
  persona: Persona;
  content: React.ReactNode;
  suggestions?: string[];
}

export const ExpertResponse = ({ persona, content, suggestions }: ExpertResponseProps) => {
  const Icon = (Icons as any)[persona.icon];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-8 p-6 bg-white rounded-lg shadow-sm border border-warmSand"
    >
      <div className="flex items-center gap-3 mb-4">
        <div className={`p-2 rounded-full bg-${persona.accentColor}/10`}>
          <Icon size={20} className={`text-${persona.accentColor}`} />
        </div>
        <div>
            <h4 className="font-display text-lg">{persona.name}</h4>
            <span className="text-xs text-charcoal/60">{persona.title}</span>
        </div>
      </div>
      
      <div className="prose prose-charcoal prose-p:leading-relaxed">
        {content}
      </div>

      {suggestions && <CuratorSuggestions suggestions={suggestions} />}
    </motion.div>
  );
};
