const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const TMDB_IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';
const TMDB_API_KEY = 'ec73a219fbe2a8737e9ba1f35eea78f9';

interface Movie {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
  genre_ids: number[];
}

interface MovieDetails extends Movie {
  genres: Array<{ id: number; name: string }>;
  runtime: number;
  tagline: string;
  status: string;
}

interface TMDBResponse<T> {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
}

async function fetchTMDB<T>(endpoint: string): Promise<T> {
  const url = new URL(`${TMDB_BASE_URL}${endpoint}`);
  url.searchParams.append('api_key', TMDB_API_KEY);
  
  const response = await fetch(url.toString(), {
    next: { revalidate: 3600 } // Cache for 1 hour
  });
  
  if (!response.ok) {
    const errorText = await response.text();
    console.error(`TMDB API Error (${response.status}):`, errorText);
    throw new Error(`TMDB API error: ${response.status} ${response.statusText}`);
  }
  
  console.log(`TMDB Success: ${endpoint}`, response.status);
  
  return response.json();
}

export async function getTrendingMovies(): Promise<Movie[]> {
  const data = await fetchTMDB<TMDBResponse<Movie>>('/trending/movie/week');
  return data.results;
}

export async function searchMovies(query: string): Promise<Movie[]> {
  if (!query.trim()) return [];
  
  const data = await fetchTMDB<TMDBResponse<Movie>>(
    `/search/movie?query=${encodeURIComponent(query)}`
  );
  return data.results;
}

export async function getMovieDetails(id: number): Promise<MovieDetails> {
  return fetchTMDB<MovieDetails>(`/movie/${id}`);
}

export function getImageUrl(path: string | null, size: string = 'w500'): string {
  if (!path) return '/placeholder-movie.jpg';
  return `https://image.tmdb.org/t/p/${size}${path}`;
}

export type { Movie, MovieDetails, TMDBResponse };
