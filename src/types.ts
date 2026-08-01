export interface UserData {
  id: string;
  passportStamps: string[];
  savedCollections: string[];
  lastDiscoveryDate: string;
}

export interface Discovery {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  category: 'story' | 'herb' | 'craft' | 'tradition';
}
