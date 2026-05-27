import type { Language } from "../types/movie";

// Netflix Logo
export const LOGO: string =
  "https://cdn.cookielaw.org/logos/dd6b162f-1a32-456a-9cfe-897231c7763c/4345ea78-053c-46d2-b11e-09adaef973dc/Netflix_Logo_PMS.png";

// Default user avatar
export const USER_AVATAR: string =
  "https://occ-0-6247-2164.1.nflxso.net/dnm/api/v6/K6hjPJd6cR6FpVELC5Pd6ovHRSk/AAAABdpkabKqQAxyWzo6QW_ZnPz1IZLqlmNfK-t4L1VIeV1DY00JhLo_LMVFp936keDxj-V5UELAVJrU--iUUY2MaDxQSSO-0qw.png?r=e6e";

// TMDB API configuration (using environment variables)
export const API_OPTIONS: RequestInit = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
  },
};

// TMDB Image CDN base URL
export const IMG_CDN_URL: string = "https://image.tmdb.org/t/p/w500";
export const IMG_CDN_URL_ORIGINAL: string = "https://image.tmdb.org/t/p/original";

// Background image for login/GPT pages
export const BG_URL: string =
  "https://assets.nflxext.com/ffe/siteui/vlv3/fc164b4b-f085-44ee-bb7f-ec7df8539eff/d23a1608-7d90-4da1-93d6-bae2fe60a69b/IN-en-20230814-popsignuptwoweeks-perspective_alpha_website_large.jpg";

// Supported languages for GPT search
export const SUPPORTED_LANGUAGES: Language[] = [
  { identifier: "en", name: "English" },
  { identifier: "hi", name: "Hindi" },
  { identifier: "es", name: "Spanish" },
];

// OpenAI API Key
export const OPENAI_API_KEY: string = import.meta.env.VITE_OPENAI_API_KEY;

export default SUPPORTED_LANGUAGES;
