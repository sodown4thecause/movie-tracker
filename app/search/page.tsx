import { searchMovies } from "@/lib/tmdb";
import { MovieCard } from "@/components/movie-card";
import { Badge } from "@/components/ui/badge";
import { Search as SearchIcon } from "lucide-react";

export const dynamic = 'force-dynamic';

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const query = q || "";
  const movies = query ? await searchMovies(query) : [];

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12">
        {/* Search Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <SearchIcon className="h-8 w-8 text-destructive" />
            <div>
              <h1 className="text-4xl font-bold text-primary tracking-wider">
                SEARCH_RESULTS
              </h1>
              <p className="text-muted-foreground font-mono mt-1">
                {query ? `QUERY: "${query.toUpperCase()}"` : "ENTER_SEARCH_TERM"}
              </p>
            </div>
          </div>

          {query && (
            <div className="flex items-center gap-4">
              <Badge className="bg-primary text-primary-foreground border-2 border-primary font-mono">
                {movies.length} RESULTS_FOUND
              </Badge>
              {movies.length > 0 && (
                <Badge className="bg-destructive/10 text-destructive border-2 border-destructive font-mono">
                  DATABASE_CONNECTED
                </Badge>
              )}
            </div>
          )}
        </div>

        {/* No Results */}
        {query && movies.length === 0 && (
          <div className="text-center py-24 border-4 border-dashed border-primary">
            <SearchIcon className="h-24 w-24 mx-auto mb-6 text-muted" />
            <h2 className="text-3xl font-bold text-primary mb-4">
              NO_RESULTS_FOUND
            </h2>
            <p className="text-muted-foreground font-mono">
              TRY_DIFFERENT_KEYWORDS
            </p>
          </div>
        )}

        {/* No Query */}
        {!query && (
          <div className="text-center py-24 border-4 border-dashed border-primary">
            <SearchIcon className="h-24 w-24 mx-auto mb-6 text-muted" />
            <h2 className="text-3xl font-bold text-primary mb-4">
              AWAITING_INPUT
            </h2>
            <p className="text-muted-foreground font-mono">
              USE_SEARCH_BAR_TO_QUERY_DATABASE
            </p>
          </div>
        )}

        {/* Results Grid */}
        {movies.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
