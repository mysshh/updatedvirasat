export interface UserData {
  id: string;
  passport: Passport;
  savedCollections: Collection[];
  lastDiscoveryDate: string;
}

export interface HeritageTrail {
  id: string;
  title: string;
  description: string;
  heroImageUrl: string;
  regionId: string;
  chapters: string[];
  estimatedDurationMinutes: number;
  difficulty: 'easy' | 'moderate' | 'challenging';
  storyIds: string[];
  plantIds: string[];
  recipeIds: string[];
  artifactIds: string[];
  audioIds: string[];
  mapData: any;
  researchReferenceIds: string[];
  completionBadgeId: string;
}

export interface Story {
  id: string;
  title: string;
  summary: string;
  fullStory: string;
  regionId: string;
  timeline: string;
  imageUrls: string[];
  audioIds: string[];
  relatedPlantIds: string[];
  relatedRecipeIds: string[];
  relatedFestivalIds: string[];
  contributorId: string;
  sourceIds: string[];
}

export interface Plant {
  id: string;
  commonName: string;
  scientificName: string;
  localNames: string[];
  imageUrls: string[];
  medicinalUses: string[];
  traditionalUses: string[];
  preparationMethods: string[];
  warnings: string[];
  relatedRecipeIds: string[];
  relatedStoryIds: string[];
  scientificReferenceIds: string[];
}

export interface Recipe {
  id: string;
  ingredients: string[];
  preparation: string[];
  history: string;
  regionId: string;
  festivalId?: string;
  relatedPlantIds: string[];
  nutritionalNotes: string;
  contributorId: string;
}

export interface Artifact {
  id: string;
  name: string;
  description: string;
  era: string;
  material: string;
  imageUrls: string[];
  history: string;
  regionId: string;
  relatedStoryId?: string;
  institutionId?: string;
  researchReferenceIds: string[];
}

export interface Festival {
  id: string;
  name: string;
  history: string;
  rituals: string[];
  foods: string[];
  music: string[];
  storyIds: string[];
  regionId: string;
  calendarDate: string;
  imageUrls: string[];
  videoUrls: string[];
}

export interface Region {
  id: string;
  name: string;
  country: string;
  state: string;
  languages: string[];
  climate: string;
  communityIds: string[];
  plantIds: string[];
  festivalIds: string[];
  storyIds: string[];
  heritageTrailIds: string[];
}

export interface Contributor {
  id: string;
  name: string;
  biography: string;
  contributions: string[];
  languages: string[];
  verificationStatus: 'unverified' | 'verified' | 'expert';
}

export interface Institution {
  id: string;
  name: string;
  description: string;
  collectionIds: string[];
  eventIds: string[];
  researchReferenceIds: string[];
}

export interface Passport {
  completedTrailIds: string[];
  badgeIds: string[];
  collectionIds: string[];
  learningStreakDays: number;
  exploredRegionIds: string[];
}

export interface Collection {
  id: string;
  name: string;
  description: string;
  coverImageUrl: string;
  savedItemIds: string[];
  visibility: 'private' | 'public';
}

export interface ResearchReference {
  id: string;
  title: string;
  authorIds: string[];
  institutionId: string;
  publicationYear: number;
  summary: string;
  relatedEntityIds: string[];
}
