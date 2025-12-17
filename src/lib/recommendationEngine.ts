import { Movie, UserPreference, Recommendation, VisualFeatures } from '@/types/movie';

// Simulated CNN feature embeddings - in production these would come from actual model inference
function getVisualEmbedding(features: VisualFeatures): number[] {
  const moodMap: Record<string, number> = { dark: 0, bright: 1, warm: 0.7, cool: 0.3, vibrant: 0.9, muted: 0.4 };
  const styleMap: Record<string, number> = { noir: 0, colorful: 1, minimalist: 0.5, dramatic: 0.7, surreal: 0.8, naturalistic: 0.3 };
  const compMap: Record<string, number> = { symmetrical: 0, dynamic: 1, centered: 0.5, 'rule-of-thirds': 0.7 };
  const lightMap: Record<string, number> = { 'high-contrast': 0, soft: 1, neon: 0.3, natural: 0.7, chiaroscuro: 0.2 };

  // Create embedding vector
  return [
    moodMap[features.mood] || 0.5,
    styleMap[features.style] || 0.5,
    compMap[features.composition] || 0.5,
    lightMap[features.lighting] || 0.5,
    // Color features (normalized RGB of dominant colors)
    ...features.dominantColors.slice(0, 3).flatMap(hex => hexToRgbNormalized(hex)),
  ];
}

function hexToRgbNormalized(hex: string): number[] {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) return [0.5, 0.5, 0.5];
  return [
    parseInt(result[1], 16) / 255,
    parseInt(result[2], 16) / 255,
    parseInt(result[3], 16) / 255,
  ];
}

function cosineSimilarity(a: number[], b: number[]): number {
  const minLen = Math.min(a.length, b.length);
  let dotProduct = 0;
  let normA = 0;
  let normB = 0;

  for (let i = 0; i < minLen; i++) {
    dotProduct += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }

  return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
}

export function calculateVisualSimilarity(movie1: Movie, movie2: Movie): number {
  const embedding1 = getVisualEmbedding(movie1.visualFeatures);
  const embedding2 = getVisualEmbedding(movie2.visualFeatures);
  return cosineSimilarity(embedding1, embedding2);
}

export function generateReasons(targetMovie: Movie, sourceMovie: Movie): string[] {
  const reasons: string[] = [];
  
  if (targetMovie.visualFeatures.mood === sourceMovie.visualFeatures.mood) {
    reasons.push(`Similar ${sourceMovie.visualFeatures.mood} visual mood`);
  }
  
  if (targetMovie.visualFeatures.style === sourceMovie.visualFeatures.style) {
    reasons.push(`Matching ${sourceMovie.visualFeatures.style} cinematography style`);
  }
  
  if (targetMovie.visualFeatures.lighting === sourceMovie.visualFeatures.lighting) {
    reasons.push(`Similar ${sourceMovie.visualFeatures.lighting} lighting composition`);
  }
  
  if (targetMovie.director === sourceMovie.director) {
    reasons.push(`Same director: ${sourceMovie.director}`);
  }
  
  const sharedGenres = targetMovie.genre.filter(g => sourceMovie.genre.includes(g));
  if (sharedGenres.length > 0) {
    reasons.push(`Shared genre: ${sharedGenres.join(', ')}`);
  }

  return reasons.length > 0 ? reasons : ['Visual pattern similarity detected'];
}

export function getRecommendations(
  movies: Movie[],
  preferences: UserPreference,
  limit: number = 8
): Recommendation[] {
  const likedMovies = movies.filter(m => preferences.likedMovies.includes(m.id));
  
  if (likedMovies.length === 0) {
    // Cold start - return diverse visual selection
    return movies
      .sort(() => Math.random() - 0.5)
      .slice(0, limit)
      .map(movie => ({
        movie,
        score: Math.random() * 0.3 + 0.7,
        reasons: ['Curated for visual diversity'],
        visualSimilarity: 0,
      }));
  }

  const recommendations: Recommendation[] = [];
  
  for (const movie of movies) {
    if (preferences.likedMovies.includes(movie.id)) continue;
    if (preferences.watchHistory.includes(movie.id)) continue;

    let totalSimilarity = 0;
    let bestReasons: string[] = [];
    let highestSimilarity = 0;

    for (const likedMovie of likedMovies) {
      const similarity = calculateVisualSimilarity(movie, likedMovie);
      totalSimilarity += similarity;
      
      if (similarity > highestSimilarity) {
        highestSimilarity = similarity;
        bestReasons = generateReasons(movie, likedMovie);
      }
    }

    const avgSimilarity = totalSimilarity / likedMovies.length;
    
    // Behavioral boost
    let behavioralBoost = 0;
    if (preferences.visualPreferences.preferredMoods.includes(movie.visualFeatures.mood)) {
      behavioralBoost += 0.1;
    }
    if (preferences.visualPreferences.preferredStyles.includes(movie.visualFeatures.style)) {
      behavioralBoost += 0.1;
    }

    recommendations.push({
      movie,
      score: Math.min(avgSimilarity + behavioralBoost, 1),
      reasons: bestReasons,
      visualSimilarity: highestSimilarity,
    });
  }

  return recommendations
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

export function getVisuallySimular(movie: Movie, allMovies: Movie[], limit: number = 4): Movie[] {
  return allMovies
    .filter(m => m.id !== movie.id)
    .map(m => ({
      movie: m,
      similarity: calculateVisualSimilarity(movie, m),
    }))
    .sort((a, b) => b.similarity - a.similarity)
    .slice(0, limit)
    .map(r => r.movie);
}
