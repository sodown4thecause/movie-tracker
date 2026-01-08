"use client";

import { Movie } from "@/lib/tmdb";
import { getImageUrl } from "@/lib/tmdb";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Check, Star } from "lucide-react";
import { useState, useEffect } from "react";

interface MovieCardProps {
  movie: Movie;
}

export function MovieCard({ movie }: MovieCardProps) {
  const [isInWatchlist, setIsInWatchlist] = useState(false);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const watchlist = JSON.parse(localStorage.getItem("watchlist") || "[]");
    setIsInWatchlist(watchlist.includes(movie.id));
  }, [movie.id]);

  const toggleWatchlist = () => {
    const watchlist = JSON.parse(localStorage.getItem("watchlist") || "[]");
    const newWatchlist = isInWatchlist
      ? watchlist.filter((id: number) => id !== movie.id)
      : [...watchlist, movie.id];
    
    localStorage.setItem("watchlist", JSON.stringify(newWatchlist));
    setIsInWatchlist(!isInWatchlist);
  };

  const rating = Math.round(movie.vote_average * 10);
  const year = movie.release_date?.split('-')[0] || 'N/A';

  return (
    <Card className="group border-2 border-primary bg-card overflow-hidden hover:border-destructive transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20">
      <div className="relative aspect-[2/3] overflow-hidden bg-background">
        {movie.poster_path && !imageError ? (
          <img
            src={getImageUrl(movie.poster_path)}
            alt={movie.title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-muted">
            <div className="text-center p-4">
              <p className="text-xs font-mono text-muted-foreground">NO_IMAGE</p>
              <p className="text-xs font-bold text-primary mt-2">{movie.title}</p>
            </div>
          </div>
        )}
        
        {/* Rating Badge - Top Left */}
        <div className="absolute top-2 left-2">
          <Badge className="bg-black/80 border-2 border-primary text-primary-foreground font-mono text-xs backdrop-blur-sm">
            <Star className="h-3 w-3 mr-1 fill-primary-foreground" />
            {rating}%
          </Badge>
        </div>

        {/* Add to Watchlist - Top Right */}
        <Button
          size="sm"
          onClick={toggleWatchlist}
          className={`absolute top-2 right-2 border-2 backdrop-blur-sm transition-all ${
            isInWatchlist
              ? "bg-destructive border-destructive text-destructive-foreground hover:bg-destructive/80"
              : "bg-primary border-primary text-primary-foreground hover:bg-primary/80"
          }`}
        >
          {isInWatchlist ? (
            <Check className="h-4 w-4" />
          ) : (
            <Plus className="h-4 w-4" />
          )}
        </Button>

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      <CardContent className="p-4">
        <h3 className="font-bold text-lg text-primary mb-1 line-clamp-1 group-hover:text-destructive transition-colors">
          {movie.title}
        </h3>
        <div className="flex items-center justify-between">
          <p className="text-sm font-mono text-muted-foreground">{year}</p>
          <Badge variant="outline" className="border-primary text-primary text-xs">
            HD
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
}
