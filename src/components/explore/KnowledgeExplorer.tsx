import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { personas } from "../../data/personas";
import * as Icons from "lucide-react";
import { ExpertResponse } from "./ExpertResponse";
import { Send } from "lucide-react";

export const KnowledgeExplorer = () => {
  const [selectedPersonaId, setSelectedPersonaId] = useState(personas[0].id);
  const selectedPersona = personas.find(p => p.id === selectedPersonaId)!;
  const [messages] = useState([
    { persona: personas[0], content: "Welcome. Ask me anything about the history of traditional crafts." }
  ]);

  return (
    <div className="grid grid-cols-4 gap-8 max-w-7xl mx-auto px-6 pt-12">
      {/* Selector */}
      <div className="col-span-1 space-y-4">
        {personas.map(p => {
          const Icon = (Icons as any)[p.icon];
          const isActive = p.id === selectedPersonaId;
          return (
            <motion.button
              key={p.id}
              onClick={() => setSelectedPersonaId(p.id)}
              className={`w-full p-4 text-left rounded-lg border-l-4 transition-all ${isActive ? 'bg-warmSand border-bronze' : 'bg-transparent border-transparent hover:bg-warmSand/50'}`}
            >
              <div className="flex items-center gap-3">
                <Icon size={18} />
                <span className="font-display text-lg">{p.name}</span>
              </div>
            </motion.button>
          )
        })}
      </div>

      {/* Conversation */}
      <div className="col-span-2 flex flex-col h-[70vh]">
        <div className="flex-1 overflow-y-auto">
          {messages.map((m, i) => <ExpertResponse key={i} persona={m.persona} content={m.content} suggestions={["Tell me more", "Reference research"]} />)}
        </div>
        
        <div className="mt-4 flex gap-2">
            <textarea className="flex-1 p-4 border border-warmSand rounded-md" placeholder={`Ask the ${selectedPersona.name}...`} />
            <button className="p-4 bg-bronze text-ivory rounded-full">
                <Send size={20} />
            </button>
        </div>
      </div>

      {/* Context */}
      <div className="col-span-1 bg-warmSand/30 p-6 rounded-lg">
        <h3 className="font-display text-xl mb-6">Related Context</h3>
        <div className="space-y-4">
            <div className="p-4 bg-ivory rounded-sm shadow-sm">Related Tradition 1</div>
            <div className="p-4 bg-ivory rounded-sm shadow-sm">Related Tradition 2</div>
        </div>
      </div>
    </div>
  );
};
