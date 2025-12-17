import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { MovieCard } from './MovieCard';
import { Recommendation } from '@/types/movie';

interface RecommendationSectionProps {
  title: string;
  subtitle?: string;
  recommendations: Recommendation[];
  likedMovies: string[];
  watchlist: string[];
  onLike: (id: string) => void;
  onAddToWatchlist: (id: string) => void;
  onSelectMovie: (movie: Recommendation['movie']) => void;
}

export function RecommendationSection({
  title,
  subtitle,
  recommendations,
  likedMovies,
  watchlist,
  onLike,
  onAddToWatchlist,
  onSelectMovie,
}: RecommendationSectionProps) {
  return (
    <section className="py-12">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="flex items-end justify-between mb-8">
          <div>
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="font-serif text-2xl md:text-3xl font-bold text-foreground"
            >
              {title}
            </motion.h2>
            {subtitle && (
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-muted-foreground mt-1"
              >
                {subtitle}
              </motion.p>
            )}
          </div>
          <motion.button
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center gap-1 text-sm text-primary hover:text-primary/80 transition-colors"
          >
            View All
            <ChevronRight className="w-4 h-4" />
          </motion.button>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
          {recommendations.map((rec, index) => (
            <MovieCard
              key={rec.movie.id}
              movie={rec.movie}
              index={index}
              isLiked={likedMovies.includes(rec.movie.id)}
              isInWatchlist={watchlist.includes(rec.movie.id)}
              onLike={onLike}
              onAddToWatchlist={onAddToWatchlist}
              onSelect={onSelectMovie}
              showSimilarity={rec.visualSimilarity > 0 ? rec.score : undefined}
              reasons={rec.reasons}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
