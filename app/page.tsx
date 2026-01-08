import { getTrendingMovies } from "@/lib/tmdb";
import { MovieCard } from "@/components/movie-card";
import { Button } from "@/components/ui/button";
import { ArrowRight, TrendingUp } from "lucide-react";

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const trendingMovies = await getTrendingMovies();
  const featuredMovie = trendingMovies[0];
  const remainingMovies = trendingMovies.slice(1);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      {featuredMovie && (
        <section className="relative h-[70vh] overflow-hidden border-b-4 border-primary">
          <div className="absolute inset-0">
            <img
              src={`https://image.tmdb.org/t/p/original${featuredMovie.backdrop_path}`}
              alt={featuredMovie.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/60 to-transparent" />
          </div>

          <div className="relative container mx-auto px-4 h-full flex items-end pb-12">
            <div className="max-w-2xl space-y-4">
              <div className="inline-flex items-center gap-2 border-2 border-destructive bg-destructive/10 px-4 py-2">
                <TrendingUp className="h-5 w-5 text-destructive" />
                <span className="font-mono text-sm font-bold text-destructive tracking-wider">
                  FEATURED_TRENDING
                </span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-bold text-primary leading-tight">
                {featuredMovie.title}
              </h1>
              
              <p className="text-lg text-muted-foreground line-clamp-3 max-w-xl">
                {featuredMovie.overview}
              </p>

              <div className="flex items-center gap-4 pt-4">
                <Button
                  size="lg"
                  className="bg-primary hover:bg-destructive text-primary-foreground border-2 border-primary font-mono tracking-wider"
                  asChild
                >
                  <a href={`/movie/${featuredMovie.id}`}>
                    VIEW_DETAILS
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Trending Grid Section */}
      <section className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-primary tracking-wider">
              TRENDING_DATABASE
            </h2>
            <p className="text-muted-foreground font-mono mt-2">
              WEEKLY_TOP_RESULTS
            </p>
          </div>
          <div className="hidden md:block">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 bg-destructive animate-pulse" />
              <span className="font-mono text-sm text-destructive">LIVE_UPDATE</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {remainingMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section>
    </div>
  );
}
