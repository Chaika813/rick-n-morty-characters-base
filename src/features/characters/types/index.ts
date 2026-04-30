/**
 * Rick & Morty Character Interface
 * Based on the official Rick & Morty API response
 */
export interface Character {
  id: number;
  name: string;
  status: 'Alive' | 'Dead' | 'unknown';
  species: string;
  type: string;
  gender: 'Female' | 'Male' | 'Genderless' | 'unknown';
  origin: {
    name: string;
    url: string;
  };
  location: {
    name: string;
    url: string;
  };
  image: string;
  episode: string[];
  url: string;
  created: string;
}

/**
 * Cached Character with timestamp for TTL tracking
 */
export interface CachedCharacter {
  data: Character;
  timestamp: number;
}

/**
 * Character Cache Store State
 */
export interface CharacterCache {
  [key: string]: CachedCharacter;
}

/**
 * Character Store Interface
 */
export interface ICharacterStore {
  // State
  cache: CharacterCache;
  selectedId: number | null;
  isLoading: boolean;
  error: string | null;

  // Actions
  cacheCharacter: (character: Character) => void;
  getCharacter: (id: number) => Character | null;
  setSelectedId: (id: number | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearCache: () => void;
  clearOne: (id: number) => void;
  getCachedIds: () => number[];
}

/**
 * API Error response
 */
export interface APIError {
  status: number;
  message: string;
}
