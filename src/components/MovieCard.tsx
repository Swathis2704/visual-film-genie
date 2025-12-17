import { motion } from 'framer-motion';
import { Heart, Plus, Play, Eye } from 'lucide-react';
import { Movie } from '@/types/movie';
import { cn } from '@/lib/utils';

interface MovieCardProps {
  movie: Movie;
  index?: number;
  isLiked?: boolean;
  isInWatchlist?: boolean;
  onLike?: (id: string) => void;
  onAddToWatchlist?: (id: string) => void;
  onSelect?: (movie: Movie) => void;
  showSimilarity?: number;
  reasons?: string[];
}

export function MovieCard({
  movie,
  index = 0,
  isLiked = false,
  isInWatchlist = false,
  onLike,
  onAddToWatchlist,
  onSelect,
  showSimilarity,
  reasons,
}: MovieCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      className="group relative"
    >
      <div 
        className="relative aspect-[2/3] rounded-lg overflow-hidden cursor-pointer poster-shadow"
        onClick={() => onSelect?.(movie)}
      >
        {/* Poster Image */}
        <img
          src={movie.poster}
          alt={movie.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-cinema-dark via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Visual Features Indicator */}
        <div className="absolute top-2 left-2 flex gap-1">
          {movie.visualFeatures.dominantColors.slice(0, 3).map((color, i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-full ring-1 ring-foreground/20"
              style={{ backgroundColor: color }}
            />
          ))}
        </div>

        {/* Similarity Badge */}
        {showSimilarity !== undefined && (
          <div className="absolute top-2 right-2 bg-primary/90 text-primary-foreground px-2 py-0.5 rounded text-xs font-medium">
            {Math.round(showSimilarity * 100)}% match
          </div>
        )}
        
        {/* Hover Content */}
        <div className="absolute inset-x-0 bottom-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <div className="flex gap-2 mb-2">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={(e) => {
                e.stopPropagation();
                onLike?.(movie.id);
              }}
              className={cn(
                "p-2 rounded-full transition-colors",
                isLiked 
                  ? "bg-primary text-primary-foreground" 
                  : "bg-secondary/80 text-secondary-foreground hover:bg-secondary"
              )}
            >
              <Heart className={cn("w-4 h-4", isLiked && "fill-current")} />
            </motion.button>
            
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={(e) => {
                e.stopPropagation();
                onAddToWatchlist?.(movie.id);
              }}
              className={cn(
                "p-2 rounded-full transition-colors",
                isInWatchlist 
                  ? "bg-primary text-primary-foreground" 
                  : "bg-secondary/80 text-secondary-foreground hover:bg-secondary"
              )}
            >
              <Plus className={cn("w-4 h-4", isInWatchlist && "rotate-45")} />
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.9 }}
              className="p-2 rounded-full bg-primary text-primary-foreground ml-auto"
            >
              <Play className="w-4 h-4 fill-current" />
            </motion.button>
          </div>

          {/* Reasons */}
          {reasons && reasons.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {reasons.slice(0, 2).map((reason, i) => (
                <span key={i} className="text-[10px] bg-secondary/60 text-secondary-foreground px-1.5 py-0.5 rounded">
                  {reason}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Gold Border on Hover */}
        <div className="absolute inset-0 rounded-lg ring-2 ring-primary/0 group-hover:ring-primary/50 transition-all duration-300" />
      </div>

      {/* Movie Info */}
      <div className="mt-3 space-y-1">
        <h3 className="font-medium text-sm text-foreground truncate group-hover:text-primary transition-colors">
          {movie.title}
        </h3>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span>{movie.year}</span>
          <span>•</span>
          <span>{movie.duration}</span>
          <span className="ml-auto flex items-center gap-1">
            <Eye className="w-3 h-3" />
            {movie.rating}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
