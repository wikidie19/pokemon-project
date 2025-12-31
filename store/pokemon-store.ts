import api from '@/service/api';
import { PokemonApiResponse, PokemonDetail } from '@/types/pokemon';
import { create } from 'zustand';

interface PokemonStore {
  isLoading: boolean;
  pokemonResponse: PokemonApiResponse | null;
  pokemonDetails: PokemonDetail[] | null;
  fetchProgress: { current: number; total: number };
  fetchPokemons: (limit: number) => Promise<void>;
  fetchPokemonDetail: (url: string) => Promise<PokemonDetail | null>;
  savePokemonToDatabase: (pokemon: PokemonDetail) => Promise<boolean>;
}

export const usePokemonStore = create<PokemonStore>((set, get) => ({
  isLoading: false,
  pokemonResponse: null,
  pokemonDetails: null,
  fetchProgress: { current: 0, total: 0 },

  fetchPokemons: async (limit?: number) => {
    set({ isLoading: true, fetchProgress: { current: 0, total: 0 } });
    try {
      const response = await api.get<PokemonApiResponse>(
        `https://pokeapi.co/api/v2/pokemon/?limit=${limit}`
      );

      set({ pokemonResponse: response.data });

      if (response.data.results) {
        set({ fetchProgress: { current: 0, total: response.data.results.length } });

        // Fetch details for each pokemon
        for (let i = 0; i < response.data.results.length; i++) {
          const pokemon = response.data.results[i];
          const detail = await get().fetchPokemonDetail(pokemon.url);

          if (detail) {
            set({ pokemonDetails: [...(get().pokemonDetails || []), detail] });
            await get().savePokemonToDatabase(detail);
          }

          set({
            fetchProgress: {
              current: i + 1,
              total: response.data.results.length,
            },
          });
        }
      }
    } catch (error) {
      console.error('Error fetching Pokemon:', error);
    } finally {
      set({ isLoading: false });
    }
  },

  fetchPokemonDetail: async (url: string) => {
    try {
      const response = await api.get<PokemonDetail>(url);
      return response.data;
    } catch (error) {
      console.error('Error fetching Pokemon detail:', error);
      return null;
    }
  },

  savePokemonToDatabase: async (pokemon: PokemonDetail) => {
    try {
      const response = await fetch('/api/pokemon/save', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(pokemon),
      });

      const result = await response.json();

      if (result.success) {
        console.log(`Pokemon ${pokemon.name} saved to database`);
        return true;
      } else {
        console.warn(`Failed to save Pokemon ${pokemon.name}:`, result.message);
        return false;
      }
    } catch (error) {
      console.error(`Error saving Pokemon ${pokemon.name} to database:`, error);
      return false;
    }
  },
}));

