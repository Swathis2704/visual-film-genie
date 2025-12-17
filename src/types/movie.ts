export interface Movie {
  id: string;
  title: string;
  year: number;
  poster: string;
  genre: string[];
  director: string;
  rating: number;
  duration: string;
  visualFeatures: VisualFeatures;
  synopsis: string;
}

export interface VisualFeatures {
  dominantColors: string[];
  mood: 'dark' | 'bright' | 'warm' | 'cool' | 'vibrant' | 'muted';
  style: 'noir' | 'colorful' | 'minimalist' | 'dramatic' | 'surreal' | 'naturalistic';
  composition: 'symmetrical' | 'dynamic' | 'centered' | 'rule-of-thirds';
  lighting: 'high-contrast' | 'soft' | 'neon' | 'natural' | 'chiaroscuro';
}

export interface UserPreference {
  likedMovies: string[];
  watchlist: string[];
  watchHistory: string[];
  visualPreferences: {
    preferredMoods: string[];
    preferredStyles: string[];
    preferredColors: string[];
  };
}

export interface Recommendation {
  movie: Movie;
  score: number;
  reasons: string[];
  visualSimilarity: number;
}
