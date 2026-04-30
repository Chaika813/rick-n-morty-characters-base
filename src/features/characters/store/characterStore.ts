import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Character, ICharacterStore } from '../types';
import { isExpired } from '../utils/cacheManager';

/**
 * Zustand store for character cache management
 * Includes localStorage persistence for cache survival after reload
 */
export const useCharacterStore = create<ICharacterStore>()(
  persist(
    (set, get) => ({
      cache: {},
      selectedId: null,
      isLoading: false,
      error: null,

      cacheCharacter: (character: Character) => {
        set((state) => ({
          cache: {
            ...state.cache,
            [character.id]: {
              data: character,
              timestamp: Date.now(),
            },
          },
        }));
      },

      getCharacter: (id: number): Character | null => {
        const state = get();
        const cached = state.cache[id];

        if (!cached) return null;

        if (isExpired(cached.timestamp)) {
          set((state) => {
            const { [id]: _, ...rest } = state.cache;
            return { cache: rest };
          });
          return null;
        }

        return cached.data;
      },

      setSelectedId: (id: number | null) => {
        set({ selectedId: id });
      },

      setLoading: (loading: boolean) => {
        set({ isLoading: loading });
      },

      setError: (error: string | null) => {
        set({ error });
      },

      clearCache: () => {
        set({
          cache: {},
          selectedId: null,
          error: null,
        });
      },

      clearOne: (id: number) => {
        set((state) => {
          const { [id]: _, ...rest } = state.cache;
          return {
            cache: rest,
            selectedId: state.selectedId === id ? null : state.selectedId,
          };
        });
      },

      getCachedIds: (): number[] => {
        return Object.keys(get().cache)
          .map((id) => parseInt(id, 10))
          .sort((a, b) => a - b);
      },
    }),
    {
      name: 'character-cache-store', 
    }
  )
);
