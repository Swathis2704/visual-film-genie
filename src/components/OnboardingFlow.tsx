import { motion } from 'framer-motion';
import { Check, ChevronRight, Sparkles } from 'lucide-react';
import { Movie } from '@/types/movie';
import { cn } from '@/lib/utils';

interface OnboardingFlowProps {
  movies: Movie[];
  selectedMovies: string[];
  onToggleMovie: (id: string) => void;
  onComplete: () => void;
}

export function OnboardingFlow({
  movies,
  selectedMovies,
  onToggleMovie,
  onComplete,
}: OnboardingFlowProps) {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="py-16 bg-gradient-to-b from-cinema-surface to-background"
    >
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm mb-4"
          >
            <Sparkles className="w-4 h-4" />
            Visual Preference Calibration
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4"
          >
            What catches your eye?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground max-w-lg mx-auto"
          >
            Select at least 3 films based on their visual appeal. 
            Our CNN will analyze your aesthetic preferences.
          </motion.p>
        </div>

        {/* Movie Grid */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 md:gap-4">
          {movies.map((movie, index) => {
            const isSelected = selectedMovies.includes(movie.id);
            return (
              <motion.button
                key={movie.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.03 }}
                onClick={() => onToggleMovie(movie.id)}
                className="relative aspect-[2/3] rounded-lg overflow-hidden group"
              >
                <img
                  src={movie.poster}
                  alt={movie.title}
                  className={cn(
                    "w-full h-full object-cover transition-all duration-300",
                    isSelected ? "scale-105" : "group-hover:scale-105"
                  )}
                />
                
                {/* Overlay */}
                <div className={cn(
                  "absolute inset-0 transition-all duration-300",
                  isSelected 
                    ? "bg-primary/20 ring-2 ring-primary ring-inset" 
                    : "bg-cinema-dark/0 group-hover:bg-cinema-dark/30"
                )} />

                {/* Check Mark */}
                <motion.div
                  initial={false}
                  animate={{ 
                    scale: isSelected ? 1 : 0,
                    opacity: isSelected ? 1 : 0 
                  }}
                  className="absolute top-2 right-2 w-6 h-6 rounded-full bg-primary flex items-center justify-center"
                >
                  <Check className="w-4 h-4 text-primary-foreground" />
                </motion.div>

                {/* Title Tooltip */}
                <div className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-cinema-dark to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="text-xs text-foreground truncate">{movie.title}</p>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex justify-center mt-10"
        >
          <button
            onClick={onComplete}
            disabled={selectedMovies.length < 3}
            className={cn(
              "flex items-center gap-2 px-8 py-3 rounded-lg font-medium transition-all",
              selectedMovies.length >= 3
                ? "bg-gradient-gold text-primary-foreground glow-gold hover:opacity-90"
                : "bg-secondary text-muted-foreground cursor-not-allowed"
            )}
          >
            Get Recommendations
            <ChevronRight className="w-5 h-5" />
            <span className="ml-2 px-2 py-0.5 rounded bg-foreground/10 text-sm">
              {selectedMovies.length}/3
            </span>
          </button>
        </motion.div>
      </div>
    </motion.section>
  );
}
