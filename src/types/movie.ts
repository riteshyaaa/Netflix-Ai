/**
 * Core movie type returned from TMDB API
 */
export interface Movie {
  id: number;
  title: string;
  original_title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
  vote_count: number;
  popularity: number;
  genre_ids: number[];
  adult: boolean;
  original_language: string;
  video: boolean;
}

/**
 * Detailed movie info (from /movie/:id endpoint)
 */
export interface MovieDetail extends Movie {
  runtime: number;
  tagline: string;
  genres: Genre[];
  budget: number;
  revenue: number;
  status: string;
  homepage: string;
  production_companies: ProductionCompany[];
}

export interface Genre {
  id: number;
  name: string;
}

export interface ProductionCompany {
  id: number;
  name: string;
  logo_path: string | null;
  origin_country: string;
}

/**
 * Cast member
 */
export interface CastMember {
  id: number;
  name: string;
  character: string;
  profile_path: string | null;
  order: number;
}

/**
 * Crew member
 */
export interface CrewMember {
  id: number;
  name: string;
  job: string;
  department: string;
  profile_path: string | null;
}

/**
 * Movie credits
 */
export interface MovieCredits {
  id: number;
  cast: CastMember[];
  crew: CrewMember[];
}

/**
 * Movie video/trailer
 */
export interface MovieVideo {
  id: string;
  key: string;
  name: string;
  site: string;
  type: string;
  official: boolean;
  published_at: string;
}

/**
 * Watchlist movie entry (stored in Firestore)
 */
export interface WatchlistMovie {
  id: number;
  title: string;
  poster_path: string | null;
  vote_average: number;
  release_date: string;
  overview: string;
  addedAt: string;
  firestoreId?: string;
}

/**
 * User information stored in Redux
 */
export interface AppUser {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
}

/**
 * Supported language entry
 */
export interface Language {
  identifier: string;
  name: string;
}

/**
 * TMDB API response wrapper
 */
export interface TMDBResponse<T> {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
}
