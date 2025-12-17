import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, Plus, Play, Eye, Clock, Star, Palette, Sun, Camera, Layers } from 'lucide-react';
import { Movie } from '@/types/movie';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface MovieDetailModalProps {
  movie: Movie | null;
  isOpen: boolean;
  onClose: () => void;
  isLiked: boolean;
  isInWatchlist: boolean;
  onLike: (id: string) => void;
  onAddToWatchlist: (id: string) => void;
  similarMovies: Movie[];
  onSelectSimilar: (movie: Movie) => void;
}

export function MovieDetailModal({
  movie,
  isOpen,
  onClose,
  isLiked,
  isInWatchlist,
  onLike,
  onAddToWatchlist,
  similarMovies,
  onSelectSimilar,
}: MovieDetailModalProps) {
  if (!movie) return null;

  const featureIcons = {
    mood: Sun,
    style: Palette,
    composition: Layers,
    lighting: Camera,
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-cinema-dark/90 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25 }}
            className="fixed inset-4 md:inset-8 lg:inset-16 bg-card rounded-xl overflow-hidden z-50 flex flex-col md:flex-row"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-secondary/80 text-foreground hover:bg-secondary transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Poster Side */}
            <div className="relative md:w-2/5 h-64 md:h-auto flex-shrink-0">
              <img
                src={movie.poster}
                alt={movie.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-card via-card/50 to-transparent" />
            </div>

            {/* Content Side */}
            <div className="flex-1 p-6 md:p-8 lg:p-12 overflow-y-auto">
              <div className="max-w-2xl">
                {/* Header */}
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {movie.genre.map((g) => (
                      <span key={g} className="px-3 py-1 text-xs font-medium bg-secondary rounded-full text-secondary-foreground">
                        {g}
                      </span>
                    ))}
                  </div>

                  <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
                    {movie.title}
                  </h2>

                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {movie.duration}
                    </span>
                    <span>{movie.year}</span>
                    <span className="flex items-center gap-1 text-primary">
                      <Star className="w-4 h-4 fill-current" />
                      {movie.rating}
                    </span>
                  </div>

                  <p className="text-muted-foreground leading-relaxed">
                    {movie.synopsis}
                  </p>

                  <p className="text-sm text-muted-foreground">
                    Directed by <span className="text-foreground">{movie.director}</span>
                  </p>
                </div>

                {/* Actions */}
                <div className="flex gap-3 mt-8">
                  <Button className="bg-gradient-gold text-primary-foreground hover:opacity-90 flex-1 md:flex-none">
                    <Play className="w-4 h-4 mr-2 fill-current" />
                    Watch Now
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => onLike(movie.id)}
                    className={cn(
                      "border-border",
                      isLiked && "bg-primary/10 border-primary text-primary"
                    )}
                  >
                    <Heart className={cn("w-4 h-4", isLiked && "fill-current")} />
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => onAddToWatchlist(movie.id)}
                    className={cn(
                      "border-border",
                      isInWatchlist && "bg-primary/10 border-primary text-primary"
                    )}
                  >
                    <Plus className={cn("w-4 h-4", isInWatchlist && "rotate-45")} />
                  </Button>
                </div>

                {/* Visual Features Section */}
                <div className="mt-10 pt-8 border-t border-border">
                  <h3 className="font-serif text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                    <Eye className="w-5 h-5 text-primary" />
                    Visual DNA Analysis
                  </h3>

                  <div className="grid grid-cols-2 gap-4">
                    {Object.entries(movie.visualFeatures)
                      .filter(([key]) => key !== 'dominantColors')
                      .map(([key, value]) => {
                        const Icon = featureIcons[key as keyof typeof featureIcons];
                        return (
                          <div key={key} className="bg-secondary/50 rounded-lg p-4">
                            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                              {Icon && <Icon className="w-4 h-4" />}
                              <span className="capitalize">{key}</span>
                            </div>
                            <div className="text-foreground font-medium capitalize">{value}</div>
                          </div>
                        );
                      })}
                  </div>

                  {/* Color Palette */}
                  <div className="mt-4">
                    <div className="text-sm text-muted-foreground mb-2">Dominant Colors</div>
                    <div className="flex gap-2">
                      {movie.visualFeatures.dominantColors.map((color, i) => (
                        <div key={i} className="flex flex-col items-center gap-1">
                          <div
                            className="w-12 h-12 rounded-lg ring-2 ring-border shadow-lg"
                            style={{ backgroundColor: color }}
                          />
                          <span className="text-[10px] text-muted-foreground font-mono">{color}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Similar Movies */}
                {similarMovies.length > 0 && (
                  <div className="mt-10 pt-8 border-t border-border">
                    <h3 className="font-serif text-lg font-semibold text-foreground mb-4">
                      Visually Similar
                    </h3>
                    <div className="flex gap-3 overflow-x-auto pb-2">
                      {similarMovies.map((m) => (
                        <button
                          key={m.id}
                          onClick={() => onSelectSimilar(m)}
                          className="flex-shrink-0 w-24 group"
                        >
                          <div className="aspect-[2/3] rounded-lg overflow-hidden ring-2 ring-transparent group-hover:ring-primary transition-all">
                            <img
                              src={m.poster}
                              alt={m.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <p className="text-xs text-muted-foreground mt-2 truncate group-hover:text-foreground transition-colors">
                            {m.title}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
