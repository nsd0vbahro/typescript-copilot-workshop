import { Pokemon } from "../models/Pokemon.js";

export async function fetchPokemon(pokemonName: string): Promise<Pokemon> {
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);

  if (!response.ok) {
    throw new Error('Pokemon not found');
  }

  return await response.json();
}



