import { motion } from 'framer-motion';
import { Film, Heart, List, Search, Sparkles, User } from 'lucide-react';
import { cn } from '@/lib/utils';

interface NavbarProps {
  likedCount: number;
  watchlistCount: number;
}

export function Navbar({ likedCount, watchlistCount }: NavbarProps) {
  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-40 bg-background/80 backdrop-blur-xl border-b border-border/50"
    >
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-gradient-gold">
            <Film className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="font-serif text-xl font-bold text-foreground">
            Cine<span className="text-primary">Vision</span>
          </span>
        </div>

        {/* Search */}
        <div className="hidden md:flex flex-1 max-w-md mx-8">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search by visual style, mood, or title..."
              className="w-full pl-10 pr-4 py-2 bg-secondary/50 border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
            />
          </div>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          <NavButton icon={<Search className="w-5 h-5" />} className="md:hidden" />
          
          <NavButton 
            icon={<Heart className="w-5 h-5" />} 
            badge={likedCount > 0 ? likedCount : undefined}
            tooltip="Liked"
          />
          
          <NavButton 
            icon={<List className="w-5 h-5" />} 
            badge={watchlistCount > 0 ? watchlistCount : undefined}
            tooltip="Watchlist"
          />
          
          <div className="w-px h-6 bg-border" />
          
          <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors">
            <div className="w-7 h-7 rounded-full bg-gradient-gold flex items-center justify-center">
              <User className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="text-sm font-medium text-foreground hidden sm:inline">Guest</span>
          </button>
        </div>
      </div>
    </motion.nav>
  );
}

function NavButton({ 
  icon, 
  badge, 
  tooltip,
  className 
}: { 
  icon: React.ReactNode; 
  badge?: number;
  tooltip?: string;
  className?: string;
}) {
  return (
    <button 
      className={cn(
        "relative p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors",
        className
      )}
      title={tooltip}
    >
      {icon}
      {badge !== undefined && (
        <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] flex items-center justify-center text-[10px] font-bold bg-primary text-primary-foreground rounded-full">
          {badge}
        </span>
      )}
    </button>
  );
}
