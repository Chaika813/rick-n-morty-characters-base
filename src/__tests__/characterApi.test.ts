import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { fetchCharacter, isValidCharacterResponse } from '../features/characters/api/characterApi';
import { Character } from '../features/characters/types';

const mockCharacterResponse: Character = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  type: '',
  gender: 'Male',
  origin: { name: 'Earth (C-137)', url: 'https://rickandmortyapi.com/api/location/1' },
  location: { name: 'Citadel of Ricks', url: 'https://rickandmortyapi.com/api/location/3' },
  image: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
  episode: ['https://rickandmortyapi.com/api/episode/1'],
  url: 'https://rickandmortyapi.com/api/character/1',
  created: '2017-11-04T18:48:46.250Z',
};

describe('Character API', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    // @ts-ignore - Vitest global.fetch
    global.fetch = vi.fn();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('fetchCharacter', () => {
    it('should fetch a character successfully', async () => {
      // @ts-ignore - Vitest global.fetch
      global.fetch = vi.fn().mockResolvedValueOnce({
        ok: true,
        json: async () => mockCharacterResponse,
      });

      const result = await fetchCharacter(1);

      expect(result).toEqual(mockCharacterResponse);
      // @ts-ignore - Vitest global.fetch
      expect(global.fetch).toHaveBeenCalledWith(
        'https://rickandmortyapi.com/api/character/1'
      );
    });

    it('should throw error for 404 not found', async () => {
      // @ts-ignore - Vitest global.fetch
      global.fetch = vi.fn().mockResolvedValueOnce({
        ok: false,
        status: 404,
        statusText: 'Not Found',
      });

      await expect(fetchCharacter(999)).rejects.toThrow(
        'Character with ID 999 not found'
      );
    });

    it('should throw error for network failures', async () => {
      // @ts-ignore - Vitest global.fetch
      global.fetch = vi.fn().mockRejectedValueOnce(new TypeError('Failed to fetch'));

      await expect(fetchCharacter(1)).rejects.toThrow(
        'Network error: Unable to fetch character'
      );
    });

    it('should throw error for other API errors', async () => {
      // @ts-ignore - Vitest global.fetch
      global.fetch = vi.fn().mockResolvedValueOnce({
        ok: false,
        status: 500,
        statusText: 'Internal Server Error',
      });

      await expect(fetchCharacter(1)).rejects.toThrow('API error');
    });
  });

  describe('isValidCharacterResponse', () => {
    it('should validate correct character response', () => {
      expect(isValidCharacterResponse(mockCharacterResponse)).toBe(true);
    });

    it('should reject null', () => {
      expect(isValidCharacterResponse(null)).toBe(false);
    });

    it('should reject undefined', () => {
      expect(isValidCharacterResponse(undefined)).toBe(false);
    });

    it('should reject non-object', () => {
      expect(isValidCharacterResponse('string')).toBe(false);
      expect(isValidCharacterResponse(123)).toBe(false);
    });

    it('should reject object with missing required fields', () => {
      const invalid = { ...mockCharacterResponse, name: undefined };
      expect(isValidCharacterResponse(invalid)).toBe(false);
    });

    it('should reject object with wrong field types', () => {
      const invalid = { ...mockCharacterResponse, id: 'string' };
      expect(isValidCharacterResponse(invalid)).toBe(false);
    });
  });
});
