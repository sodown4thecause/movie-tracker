"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { Search, Menu, Skull } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

export function Navbar() {
  const router = useRouter();
  const [watchlist, setWatchlist] = useState<number[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const stored = localStorage.getItem("watchlist");
    if (stored) {
      setWatchlist(JSON.parse(stored));
    }
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchQuery("");
    }
  };

  return (
    <nav className="border-b-4 border-primary bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-4">
          {/* Logo - Doom HUD style */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="relative">
              <Skull className="h-8 w-8 text-primary group-hover:text-destructive transition-colors" />
              <div className="absolute inset-0 bg-primary/20 blur-lg group-hover:bg-destructive/20 transition-colors" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-wider uppercase text-primary">
                MOVIE
              </span>
              <span className="text-xs font-mono tracking-widest text-destructive">
                TRACKER_v1.0
              </span>
            </div>
          </Link>

          {/* Search Bar - Industrial look */}
          <form onSubmit={handleSearch} className="flex-1 max-w-xl">
            <div className="relative">
              <Input
                type="search"
                placeholder="SEARCH_DATABASE..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-background border-2 border-primary text-foreground font-mono placeholder:text-muted-foreground focus:border-destructive focus:ring-destructive"
              />
              <Button
                type="submit"
                size="sm"
                variant="default"
                className="absolute right-1 top-1 bg-primary hover:bg-destructive text-primary-foreground"
              >
                <Search className="h-4 w-4" />
              </Button>
            </div>
          </form>

          {/* Watchlist & Menu */}
          <div className="flex items-center gap-3">
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  className="border-2 border-primary bg-background hover:bg-primary hover:text-primary-foreground font-mono text-sm"
                >
                  <Skull className="h-4 w-4 mr-2" />
                  WATCHLIST
                  <Badge variant="destructive" className="ml-2">
                    {watchlist.length}
                  </Badge>
                </Button>
              </SheetTrigger>
              <SheetContent className="w-full sm:w-[400px] bg-card border-primary border-2">
                <div className="mt-8">
                  <h2 className="text-2xl font-bold tracking-wider text-primary mb-6 border-b-2 border-primary pb-2">
                    WATCHLIST_DATABASE
                  </h2>
                  <WatchlistContent watchlistIds={watchlist} />
                </div>
              </SheetContent>
            </Sheet>

            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden border-2 border-primary"
            >
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}

function WatchlistContent({ watchlistIds }: { watchlistIds: number[] }) {
  const [movies, setMovies] = useState<any[]>([]);

  useEffect(() => {
    if (watchlistIds.length === 0) return;
    
    Promise.all(
      watchlistIds.map((id) =>
        fetch(`/api/movie/${id}`).then((res) => res.json())
      )
    ).then(setMovies);
  }, [watchlistIds]);

  if (watchlistIds.length === 0) {
    return (
      <div className="text-center py-12 border-2 border-dashed border-muted">
        <Skull className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
        <p className="text-muted-foreground font-mono">NO_DATA_FOUND</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {movies.map((movie) => (
        <Link
          key={movie.id}
          href={`/movie/${movie.id}`}
          className="block border-2 border-primary bg-background hover:bg-primary/10 p-3 transition-colors"
        >
          <div className="flex gap-3">
            <img
              src={`https://image.tmdb.org/t/p/w154${movie.poster_path}`}
              alt={movie.title}
              className="w-16 h-24 object-cover border border-primary"
            />
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-primary truncate">{movie.title}</h3>
              <p className="text-sm text-muted-foreground">{movie.release_date?.split('-')[0]}</p>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
