import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useCharacterSearch } from '../features/characters/hooks/useCharacterSearch';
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
  episode: ['https://rickandmortyapi.com/api/episode/1'],
  url: '',
  created: '2017-11-04T18:48:46.250Z',
};

describe('useCharacterSearch', () => {
  beforeEach(() => {
    useCharacterStore.getState().clearCache();
    useCharacterStore.getState().setError(null);
    vi.clearAllMocks();
    globalThis.fetch = vi.fn() as typeof fetch;
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should return false and set error for non-numeric ID', async () => {
    const { result } = renderHook(() => useCharacterSearch());

    let success!: boolean;
    await act(async () => {
      success = await result.current.searchCharacter('abc');
    });

    expect(success).toBe(false);
    expect(result.current.error).toMatch(/valid character ID/i);
  });

  it('should return false and set error for out-of-range ID (0)', async () => {
    const { result } = renderHook(() => useCharacterSearch());

    let success!: boolean;
    await act(async () => {
      success = await result.current.searchCharacter(0);
    });

    expect(success).toBe(false);
    expect(result.current.error).toBeTruthy();
  });

  it('should return false and set error for out-of-range ID (827)', async () => {
    const { result } = renderHook(() => useCharacterSearch());

    let success!: boolean;
    await act(async () => {
      success = await result.current.searchCharacter(827);
    });

    expect(success).toBe(false);
    expect(result.current.error).toBeTruthy();
  });

  it('should fetch and cache a character for a valid ID', async () => {
    (globalThis.fetch as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
      ok: true,
      json: async () => mockCharacter,
    });

    const { result } = renderHook(() => useCharacterSearch());

    let success!: boolean;
    await act(async () => {
      success = await result.current.searchCharacter(1);
    });

    expect(success).toBe(true);
    expect(result.current.error).toBeNull();
    expect(useCharacterStore.getState().getCharacter(1)).toEqual(mockCharacter);
  });

  it('should return cached character without making a network request', async () => {
    useCharacterStore.getState().cacheCharacter(mockCharacter);

    const { result } = renderHook(() => useCharacterSearch());

    let success!: boolean;
    await act(async () => {
      success = await result.current.searchCharacter(1);
    });

    expect(success).toBe(true);
    expect(globalThis.fetch).not.toHaveBeenCalled();
  });

  it('should set error on 404 API response', async () => {
    // Use a valid-range ID so the hook proceeds to fetch, then simulate the API 404
    (globalThis.fetch as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
      ok: false,
      status: 404,
      statusText: 'Not Found',
    });

    const { result } = renderHook(() => useCharacterSearch());

    let success!: boolean;
    await act(async () => {
      success = await result.current.searchCharacter(100);
    });

    expect(success).toBe(false);
    expect(result.current.error).toMatch(/not found/i);
  });

  it('should set error on network failure', async () => {
    (globalThis.fetch as ReturnType<typeof vi.fn>).mockRejectedValueOnce(
      new TypeError('Failed to fetch')
    );

    const { result } = renderHook(() => useCharacterSearch());

    let success!: boolean;
    await act(async () => {
      success = await result.current.searchCharacter(1);
    });

    expect(success).toBe(false);
    expect(result.current.error).toMatch(/network error/i);
  });

  it('should clear loading state after fetch completes', async () => {
    (globalThis.fetch as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
      ok: true,
      json: async () => mockCharacter,
    });

    const { result } = renderHook(() => useCharacterSearch());

    await act(async () => {
      await result.current.searchCharacter(1);
    });

    expect(result.current.isLoading).toBe(false);
  });

  it('should clear loading state even when fetch fails', async () => {
    (globalThis.fetch as ReturnType<typeof vi.fn>).mockRejectedValueOnce(new Error('fail'));

    const { result } = renderHook(() => useCharacterSearch());

    await act(async () => {
      await result.current.searchCharacter(1);
    });

    expect(result.current.isLoading).toBe(false);
  });
});
