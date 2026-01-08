import { getMovieDetails } from "@/lib/tmdb";
import { getImageUrl } from "@/lib/tmdb";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Star, Clock, Calendar, Film } from "lucide-react";
import Link from "next/link";

export default async function MoviePage({
  params,
}: {
  params: { id: string };
}) {
  const movie = await getMovieDetails(parseInt(params.id));
  const rating = Math.round(movie.vote_average * 10);
  const runtime = Math.floor(movie.runtime / 60);
  const minutes = movie.runtime % 60;

  return (
    <div className="min-h-screen bg-background">
      {/* Backdrop with Gradient Overlay */}
      <div className="relative h-[60vh] overflow-hidden border-b-4 border-primary">
        <div className="absolute inset-0">
          <img
            src={getImageUrl(movie.backdrop_path, 'original')}
            alt={movie.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/90 to-background/50" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-transparent" />
        </div>

        <div className="container mx-auto px-4 h-full flex items-end pb-12 relative">
          <div className="flex gap-8 items-end">
            {/* Poster */}
            <div className="hidden md:block flex-shrink-0">
              <img
                src={getImageUrl(movie.poster_path, 'w500')}
                alt={movie.title}
                className="w-64 h-96 object-cover border-4 border-primary shadow-2xl shadow-primary/50"
              />
            </div>

            {/* Title and Basic Info */}
            <div className="space-y-4 pb-4">
              <div className="flex items-center gap-3">
                <Badge className="bg-destructive text-destructive-foreground border-2 border-destructive font-mono">
                  HD
                </Badge>
                {rating >= 70 && (
                  <Badge className="bg-primary text-primary-foreground border-2 border-primary font-mono">
                    TOP_RATED
                  </Badge>
                )}
              </div>

              <h1 className="text-4xl md:text-6xl font-bold text-primary leading-tight">
                {movie.title}
              </h1>

              {movie.tagline && (
                <p className="text-lg text-destructive font-mono italic">
                  "{movie.tagline}"
                </p>
              )}

              <div className="flex flex-wrap items-center gap-4 text-sm font-mono text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-primary" />
                  {movie.release_date?.split('-')[0]}
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-primary" />
                  {runtime}h {minutes}m
                </div>
                <div className="flex items-center gap-2">
                  <Star className="h-4 w-4 text-destructive fill-destructive" />
                  {rating}%
                </div>
              </div>

              <div className="flex items-center gap-3 pt-4">
                <Link href="/">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground font-mono tracking-wider"
                  >
                    <ArrowLeft className="mr-2 h-5 w-5" />
                    BACK
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Details Section */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Left Column - Overview */}
          <div className="md:col-span-2 space-y-8">
            <div className="border-2 border-primary bg-card p-6">
              <h2 className="text-2xl font-bold text-primary mb-4 flex items-center gap-2">
                <Film className="h-6 w-6" />
                SYNOPSIS
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {movie.overview}
              </p>
            </div>

            {/* Genres */}
            <div className="border-2 border-primary bg-card p-6">
              <h2 className="text-2xl font-bold text-primary mb-4">
                GENRES
              </h2>
              <div className="flex flex-wrap gap-3">
                {movie.genres.map((genre) => (
                  <Badge
                    key={genre.id}
                    variant="outline"
                    className="border-2 border-primary text-primary px-4 py-2 text-sm font-mono hover:bg-primary hover:text-primary-foreground transition-colors"
                  >
                    {genre.name.toUpperCase()}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Stats */}
          <div className="space-y-6">
            <div className="border-2 border-destructive bg-card p-6">
              <h3 className="text-xl font-bold text-destructive mb-4 font-mono">
                METADATA
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center border-b border-muted pb-2">
                  <span className="text-muted-foreground">Status</span>
                  <Badge className="bg-primary text-primary-foreground font-mono">
                    {movie.status}
                  </Badge>
                </div>
                <div className="flex justify-between items-center border-b border-muted pb-2">
                  <span className="text-muted-foreground">Rating</span>
                  <span className="font-mono text-primary">{rating}%</span>
                </div>
                <div className="flex justify-between items-center border-b border-muted pb-2">
                  <span className="text-muted-foreground">Runtime</span>
                  <span className="font-mono text-primary">
                    {movie.runtime} min
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Release</span>
                  <span className="font-mono text-primary">
                    {movie.release_date}
                  </span>
                </div>
              </div>
            </div>

            <div className="border-2 border-primary bg-card p-6">
              <h3 className="text-xl font-bold text-primary mb-4 font-mono">
                DATABASE_ID
              </h3>
              <div className="font-mono text-3xl text-destructive">
                #{movie.id}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
