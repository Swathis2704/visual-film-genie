import { useState, useMemo, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { OnboardingFlow } from '@/components/OnboardingFlow';
import { RecommendationSection } from '@/components/RecommendationSection';
import { MovieDetailModal } from '@/components/MovieDetailModal';
import { movies } from '@/data/movies';
import { Movie, UserPreference, Recommendation } from '@/types/movie';
import { getRecommendations, getVisuallySimular } from '@/lib/recommendationEngine';
import { useToast } from '@/hooks/use-toast';

export default function Index() {
  const { toast } = useToast();
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  
  const [preferences, setPreferences] = useState<UserPreference>({
    likedMovies: [],
    watchlist: [],
    watchHistory: [],
    visualPreferences: {
      preferredMoods: [],
      preferredStyles: [],
      preferredColors: [],
    },
  });

  const handleExplore = () => {
    setShowOnboarding(true);
    // Smooth scroll to onboarding
    setTimeout(() => {
      document.getElementById('onboarding')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleToggleOnboardingMovie = (id: string) => {
    setPreferences(prev => ({
      ...prev,
      likedMovies: prev.likedMovies.includes(id)
        ? prev.likedMovies.filter(m => m !== id)
        : [...prev.likedMovies, id],
    }));
  };

  const handleCompleteOnboarding = () => {
    if (preferences.likedMovies.length >= 3) {
      // Extract visual preferences from liked movies
      const likedMovieData = movies.filter(m => preferences.likedMovies.includes(m.id));
      const moods = [...new Set(likedMovieData.map(m => m.visualFeatures.mood))];
      const styles = [...new Set(likedMovieData.map(m => m.visualFeatures.style))];
      
      setPreferences(prev => ({
        ...prev,
        visualPreferences: {
          preferredMoods: moods,
          preferredStyles: styles,
          preferredColors: [],
        },
      }));
      
      setHasCompletedOnboarding(true);
      toast({
        title: "Visual Profile Created",
        description: `Analyzed ${preferences.likedMovies.length} films to understand your aesthetic preferences.`,
      });
      
      // Scroll to recommendations
      setTimeout(() => {
        document.getElementById('recommendations')?.scrollIntoView({ behavior: 'smooth' });
      }, 300);
    }
  };

  const handleLike = useCallback((id: string) => {
    setPreferences(prev => {
      const isLiked = prev.likedMovies.includes(id);
      toast({
        title: isLiked ? "Removed from likes" : "Added to likes",
        description: isLiked 
          ? "This will adjust your recommendations." 
          : "Your visual preferences are being updated.",
      });
      return {
        ...prev,
        likedMovies: isLiked
          ? prev.likedMovies.filter(m => m !== id)
          : [...prev.likedMovies, id],
      };
    });
  }, [toast]);

  const handleAddToWatchlist = useCallback((id: string) => {
    setPreferences(prev => {
      const isInWatchlist = prev.watchlist.includes(id);
      toast({
        title: isInWatchlist ? "Removed from watchlist" : "Added to watchlist",
      });
      return {
        ...prev,
        watchlist: isInWatchlist
          ? prev.watchlist.filter(m => m !== id)
          : [...prev.watchlist, id],
      };
    });
  }, [toast]);

  const handleSelectMovie = useCallback((movie: Movie) => {
    setSelectedMovie(movie);
  }, []);

  // Generate recommendations
  const recommendations = useMemo<Recommendation[]>(() => {
    if (!hasCompletedOnboarding) return [];
    return getRecommendations(movies, preferences, 12);
  }, [preferences, hasCompletedOnboarding]);

  // Curated collections
  const trendingMovies = useMemo<Recommendation[]>(() => {
    return movies.slice(0, 6).map(movie => ({
      movie,
      score: Math.random() * 0.3 + 0.7,
      reasons: ['Trending this week'],
      visualSimilarity: 0,
    }));
  }, []);

  // Similar movies for detail modal
  const similarMovies = useMemo(() => {
    if (!selectedMovie) return [];
    return getVisuallySimular(selectedMovie, movies, 4);
  }, [selectedMovie]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar 
        likedCount={preferences.likedMovies.length}
        watchlistCount={preferences.watchlist.length}
      />

      {/* Main Content */}
      <main className="pt-16">
        {/* Hero */}
        <HeroSection onExplore={handleExplore} />

        {/* Onboarding */}
        {showOnboarding && (
          <div id="onboarding">
            <OnboardingFlow
              movies={movies}
              selectedMovies={preferences.likedMovies}
              onToggleMovie={handleToggleOnboardingMovie}
              onComplete={handleCompleteOnboarding}
            />
          </div>
        )}

        {/* Recommendations */}
        <div id="recommendations">
          {hasCompletedOnboarding && recommendations.length > 0 && (
            <RecommendationSection
              title="Recommended For You"
              subtitle="Based on your visual preferences and behavioral patterns"
              recommendations={recommendations}
              likedMovies={preferences.likedMovies}
              watchlist={preferences.watchlist}
              onLike={handleLike}
              onAddToWatchlist={handleAddToWatchlist}
              onSelectMovie={handleSelectMovie}
            />
          )}

          {/* Trending/Featured */}
          <RecommendationSection
            title="Visually Striking"
            subtitle="Films with exceptional cinematography and visual composition"
            recommendations={trendingMovies}
            likedMovies={preferences.likedMovies}
            watchlist={preferences.watchlist}
            onLike={handleLike}
            onAddToWatchlist={handleAddToWatchlist}
            onSelectMovie={handleSelectMovie}
          />

          {/* Mood-based collection */}
          <section className="py-16 bg-gradient-to-b from-background to-cinema-surface">
            <div className="container mx-auto px-6">
              <motion.h2
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-8"
              >
                Browse by Visual Mood
              </motion.h2>
              
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {['Dark', 'Warm', 'Cool', 'Vibrant', 'Muted', 'Bright'].map((mood, i) => (
                  <motion.button
                    key={mood}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    whileHover={{ scale: 1.02 }}
                    className="relative aspect-video rounded-lg overflow-hidden group"
                  >
                    <div className={`absolute inset-0 ${getMoodGradient(mood)} opacity-80 group-hover:opacity-100 transition-opacity`} />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="font-serif text-lg font-semibold text-foreground">{mood}</span>
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>
          </section>
        </div>

        {/* Footer */}
        <footer className="py-12 border-t border-border">
          <div className="container mx-auto px-6 text-center">
            <p className="text-muted-foreground text-sm">
              Powered by CNN-based visual feature extraction • Deep learning recommendation engine
            </p>
          </div>
        </footer>
      </main>

      {/* Movie Detail Modal */}
      <MovieDetailModal
        movie={selectedMovie}
        isOpen={!!selectedMovie}
        onClose={() => setSelectedMovie(null)}
        isLiked={selectedMovie ? preferences.likedMovies.includes(selectedMovie.id) : false}
        isInWatchlist={selectedMovie ? preferences.watchlist.includes(selectedMovie.id) : false}
        onLike={handleLike}
        onAddToWatchlist={handleAddToWatchlist}
        similarMovies={similarMovies}
        onSelectSimilar={handleSelectMovie}
      />
    </div>
  );
}

function getMoodGradient(mood: string): string {
  const gradients: Record<string, string> = {
    Dark: 'bg-gradient-to-br from-zinc-900 to-slate-800',
    Warm: 'bg-gradient-to-br from-amber-700 to-orange-600',
    Cool: 'bg-gradient-to-br from-blue-800 to-cyan-700',
    Vibrant: 'bg-gradient-to-br from-pink-600 to-purple-600',
    Muted: 'bg-gradient-to-br from-stone-600 to-zinc-500',
    Bright: 'bg-gradient-to-br from-yellow-400 to-amber-500',
  };
  return gradients[mood] || gradients.Dark;
}
