import { Character } from '../types';

const API_BASE_URL = 'https://rickandmortyapi.com/api/character';

/**
 * Fetch a character by ID from Rick & Morty API
 * Throws an error if the character is not found or network error occurs
 */
export const fetchCharacter = async (id: number): Promise<Character> => {
  try {
    const response = await fetch(`${API_BASE_URL}/${id}`);

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error(`Character with ID ${id} not found`);
      }
      throw new Error(`API error: ${response.statusText}`);
    }

    const data: Character = await response.json();
    return data;
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error('Network error: Unable to fetch character. Please check your connection.');
    }
    throw error;
  }
};

/**
 * Validate API response structure
 */
export const isValidCharacterResponse = (data: unknown): data is Character => {
  if (typeof data !== 'object' || data === null) return false;

  const char = data as Record<string, unknown>;
  return (
    typeof char.id === 'number' &&
    typeof char.name === 'string' &&
    typeof char.status === 'string' &&
    typeof char.species === 'string' &&
    typeof char.gender === 'string' &&
    typeof char.image === 'string'
  );
};
