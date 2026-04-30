import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useCharacterStore } from '../features/characters/store/characterStore';
import { Character } from '../features/characters/types';

const mockCharacter: Character = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  type: '',
  gender: 'Male',
  origin: { name: 'Earth (C-137)', url: '' },
  location: { name: 'Citadel of Ricks', url: '' },
  image: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
  episode: ['S01E01'],
  url: '',
  created: '2017-11-04T18:48:46.250Z',
};

describe('Character Store (Zustand)', () => {
  beforeEach(() => {
    const store = useCharacterStore.getState();
    store.clearCache();
  });

  it('should cache a character', () => {
    const { result } = renderHook(() => useCharacterStore());

    act(() => {
      result.current.cacheCharacter(mockCharacter);
    });

    expect(result.current.cache[1]).toBeDefined();
    expect(result.current.cache[1].data.name).toBe('Rick Sanchez');
  });

  it('should retrieve a cached character', () => {
    const { result } = renderHook(() => useCharacterStore());

    act(() => {
      result.current.cacheCharacter(mockCharacter);
    });

    const retrieved = result.current.getCharacter(1);
    expect(retrieved).toEqual(mockCharacter);
  });

  it('should return null for non-existent character', () => {
    const { result } = renderHook(() => useCharacterStore());

    const retrieved = result.current.getCharacter(999);
    expect(retrieved).toBeNull();
  });

  it('should remove expired entries', () => {
    const { result } = renderHook(() => useCharacterStore());
    const realNow = Date.now();

    act(() => {
      result.current.cacheCharacter(mockCharacter);
    });

    // Advance fake time 1 hour + 1 second past the cache timestamp
    vi.useFakeTimers();
    vi.setSystemTime(realNow + 3_601_000);

    try {
      const retrieved = result.current.getCharacter(1);
      expect(retrieved).toBeNull();
    } finally {
      vi.useRealTimers();
    }
  });

  it('should clear a single character from cache', () => {
    const { result } = renderHook(() => useCharacterStore());

    act(() => {
      result.current.cacheCharacter(mockCharacter);
      result.current.cacheCharacter({
        ...mockCharacter,
        id: 2,
        name: 'Morty Smith',
      });
    });

    expect(result.current.getCachedIds()).toContain(1);
    expect(result.current.getCachedIds()).toContain(2);

    act(() => {
      result.current.clearOne(1);
    });

    expect(result.current.getCachedIds()).not.toContain(1);
    expect(result.current.getCachedIds()).toContain(2);
  });

  it('should clear entire cache', () => {
    const { result } = renderHook(() => useCharacterStore());

    act(() => {
      result.current.cacheCharacter(mockCharacter);
      result.current.cacheCharacter({
        ...mockCharacter,
        id: 2,
        name: 'Morty Smith',
      });
    });

    expect(result.current.getCachedIds().length).toBe(2);

    act(() => {
      result.current.clearCache();
    });

    expect(result.current.getCachedIds().length).toBe(0);
  });

  it('should set selected character ID', () => {
    const { result } = renderHook(() => useCharacterStore());

    act(() => {
      result.current.setSelectedId(1);
    });

    expect(result.current.selectedId).toBe(1);
  });

  it('should set loading state', () => {
    const { result } = renderHook(() => useCharacterStore());

    act(() => {
      result.current.setLoading(true);
    });

    expect(result.current.isLoading).toBe(true);

    act(() => {
      result.current.setLoading(false);
    });

    expect(result.current.isLoading).toBe(false);
  });

  it('should set error message', () => {
    const { result } = renderHook(() => useCharacterStore());

    const errorMsg = 'Test error';
    act(() => {
      result.current.setError(errorMsg);
    });

    expect(result.current.error).toBe(errorMsg);
  });

  it('should get all cached IDs sorted', () => {
    const { result } = renderHook(() => useCharacterStore());

    act(() => {
      result.current.cacheCharacter({ ...mockCharacter, id: 5 });
      result.current.cacheCharacter({ ...mockCharacter, id: 2 });
      result.current.cacheCharacter({ ...mockCharacter, id: 8 });
    });

    const ids = result.current.getCachedIds();
    expect(ids).toEqual([2, 5, 8]);
  });
});
