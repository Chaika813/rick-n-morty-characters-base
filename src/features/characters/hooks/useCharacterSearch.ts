import { useCallback } from 'react';
import { useCharacterStore } from '../store/characterStore';
import { fetchCharacter } from '../api/characterApi';
import { isValidId } from '../utils/cacheManager';

/**
 * Custom hook for character search with automatic cache management
 */
export const useCharacterSearch = () => {
  const {
    cache,
    isLoading,
    error,
    setLoading,
    setError,
    cacheCharacter,
    getCharacter,
  } = useCharacterStore();

  const searchCharacter = useCallback(
    async (id: string | number): Promise<boolean> => {
      if (!isValidId(id)) {
        setError('Please enter a valid character ID (1-826)');
        return false;
      }

      const numId = typeof id === 'string' ? parseInt(id, 10) : id;

      const cached = getCharacter(numId);
      if (cached) {
        setError(null);
        return true;
      }

      setLoading(true);
      setError(null);

      try {
        const character = await fetchCharacter(numId);
        cacheCharacter(character);
        return true;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to fetch character';
        setError(message);
        return false;
      } finally {
        setLoading(false);
      }
    },
    [cacheCharacter, getCharacter, setError, setLoading]
  );

  return { searchCharacter, isLoading, error, cache };
};
