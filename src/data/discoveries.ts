export interface Discovery {
  id: string;
  date: string;
  type: 'herb' | 'recipe' | 'word' | 'craft' | 'festival' | 'science';
  title: string;
  subtitle: string;
  image: string;
  body: string;
  region: string;
  tags: string[];
  layout: 'split-left' | 'split-right' | 'centered' | 'overlay';
}

export const discoveries: Discovery[] = [
  {
    id: '1',
    date: '2026-08-01',
    type: 'herb',
    title: "Ashwagandha: The Strength of the Himalayas",
    subtitle: "Ancient root, modern resilience",
    image: 'https://picsum.photos/seed/herb/1200/800',
    body: "Ashwagandha (Withania somnifera) has been a cornerstone of Ayurvedic medicine for over 3,000 years. Known as the 'strength of a horse', it helps the body manage stress and enhances vitality.\n\nTraditional practitioners utilize the root powder mixed with warm milk or honey, creating a potent elixir that is believed to restore balance to the mind and body.",
    region: "Ladakh",
    tags: ["Ayurveda", "Himalayas", "Wellness"],
    layout: 'split-left'
  },
  {
    id: '2',
    date: '2026-08-02',
    type: 'recipe',
    title: "The Lost Recipe of Rogan Josh from Kashmir",
    subtitle: "A symphony of slow-cooked spices",
    image: 'https://picsum.photos/seed/recipe/1200/800',
    body: "Originally brought to the region by Persian influences, this deep red lamb curry has evolved into a Kashmir signature. The secret lies in the meticulous preparation of Ratanjot (alkanet root).\n\nUnlike modern versions, the traditional recipe requires slow cooking in copper pots, allowing the complex blend of fennel, ginger, and yogurt to harmonize over several hours.",
    region: "Kashmir",
    tags: ["Cuisine", "Heritage", "Persian influence"],
    layout: 'split-right'
  }
];
