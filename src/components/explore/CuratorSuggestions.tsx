import { motion } from "motion/react";
import { CTAButton } from "../ui/CTAButton";

interface CuratorSuggestionsProps {
  suggestions: string[];
}

export const CuratorSuggestions = ({ suggestions }: CuratorSuggestionsProps) => {
  return (
    <div className="flex gap-4 mt-8 pb-4 overflow-x-auto">
      {suggestions.map((suggestion, i) => (
        <button key={i} className="px-4 py-2 text-sm bg-warmSand border border-clay/20 rounded-full hover:bg-clay/10 transition-colors whitespace-nowrap">
          {suggestion}
        </button>
      ))}
    </div>
  );
};
