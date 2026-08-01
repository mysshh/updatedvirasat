export interface Tradition {
  type: 'plant' | 'recipe' | 'story' | 'craft';
  title: string;
  image: string;
  snippet: string;
}

export interface Region {
  id: string;
  name: string;
  state: string;
  coordinates: { x: number; y: number };
  image: string;
  description: string;
  traditionCount: number;
  traditions: Tradition[];
}

export const regions: Region[] = [
  {
    id: 'ladakh',
    name: 'Ladakh',
    state: 'Jammu & Kashmir',
    coordinates: { x: 50, y: 15 },
    image: 'https://picsum.photos/seed/ladakh/1920/1080',
    description: 'A high-altitude desert known for its resilient traditions and Tibetan-influenced culture.',
    traditionCount: 12,
    traditions: [
      { type: 'plant', title: 'Sea Buckthorn Remedies', image: 'https://picsum.photos/seed/sb/400/300', snippet: 'Healing berries used for centuries.' },
      { type: 'story', title: 'Monastic Oral Histories', image: 'https://picsum.photos/seed/monk/400/300', snippet: 'Wisdom passed through generations.' }
    ]
  },
  {
    id: 'kerala',
    name: 'Kerala',
    state: 'Kerala',
    coordinates: { x: 45, y: 85 },
    image: 'https://picsum.photos/seed/kerala/1920/1080',
    description: 'The land of spices and the ancient wellness science of Ayurveda.',
    traditionCount: 25,
    traditions: [
      { type: 'recipe', title: 'Sadya Feast Techniques', image: 'https://picsum.photos/seed/sadya/400/300', snippet: 'Mastering the art of traditional serving.' },
      { type: 'craft', title: 'Kathakali Mask Craft', image: 'https://picsum.photos/seed/mask/400/300', snippet: 'Intricate storytelling through art.' }
    ]
  },
  {
    id: 'nagaland',
    name: 'Nagaland',
    state: 'Nagaland',
    coordinates: { x: 90, y: 40 },
    image: 'https://picsum.photos/seed/nagaland/1920/1080',
    description: 'Rich tapestry of tribal cultures and profound connection to nature.',
    traditionCount: 18,
    traditions: [
      { type: 'craft', title: 'Naga Weaving Patterns', image: 'https://picsum.photos/seed/weave/400/300', snippet: 'Symbolism embedded in textiles.' },
      { type: 'story', title: 'Tribal Oral Narratives', image: 'https://picsum.photos/seed/story/400/300', snippet: 'Legends of the hills.' }
    ]
  },
  {
    id: 'kutch',
    name: 'Kutch',
    state: 'Gujarat',
    coordinates: { x: 15, y: 45 },
    image: 'https://picsum.photos/seed/kutch/1920/1080',
    description: 'A land of salt deserts, exquisite embroideries, and ancient trade routes.',
    traditionCount: 20,
    traditions: [
      { type: 'craft', title: 'Ajrakh Block Printing', image: 'https://picsum.photos/seed/ajrakh/400/300', snippet: 'Geometrical perfection in dye.' },
      { type: 'craft', title: 'Rabari Embroidery', image: 'https://picsum.photos/seed/emb/400/300', snippet: 'Hand-stitched heritage.' }
    ]
  },
  {
    id: 'meghalaya',
    name: 'Meghalaya',
    state: 'Meghalaya',
    coordinates: { x: 85, y: 45 },
    image: 'https://picsum.photos/seed/meghalaya/1920/1080',
    description: 'The land of living root bridges and cloud-kissed mountains.',
    traditionCount: 15,
    traditions: [
      { type: 'craft', title: 'Living Root Bridge Engineering', image: 'https://picsum.photos/seed/bridge/400/300', snippet: 'Nature-based infrastructure.' }
    ]
  },
  {
    id: 'andaman',
    name: 'Andaman & Nicobar',
    state: 'UT',
    coordinates: { x: 95, y: 80 },
    image: 'https://picsum.photos/seed/andaman/1920/1080',
    description: 'Unique coastal wisdom preserved on remote island communities.',
    traditionCount: 10,
    traditions: [
      { type: 'story', title: 'Island Coastal Lore', image: 'https://picsum.photos/seed/island/400/300', snippet: 'Ocean-centered ancient tales.' }
    ]
  }
];
