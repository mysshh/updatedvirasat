export const tokens = {
  colors: {
    ivory: "#FAF8F5",
    warmSand: "#F2EDE4",
    terracotta: "#C67B5C",
    bronze: "#B87333",
    mutedGold: "#C9A961",
    deepForest: "#2D4A3E",
    charcoal: "#2D2A26",
    clay: "#D4A574",
    ochre: "#CC7722",
  },
  fonts: {
    display: "'Playfair Display', Georgia, serif",
    body: "'Inter', system-ui, sans-serif",
  },
  spacing: {
    sectionGap: 96,
    contentMax: 1280,
    cardPadding: 32,
  },
  animation: {
    defaultEase: [0.25, 0.46, 0.45, 0.94] as const,
    durations: {
      micro: 0.3,
      page: 0.6,
      hero: 20,
    },
  },
  shadows: "0 4px 6px -1px rgba(198, 123, 92, 0.1), 0 2px 4px -1px rgba(198, 123, 92, 0.06)",
} as const;
