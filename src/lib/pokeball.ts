import { CaughtPokemon } from '../models/Pokemon';

const setInStorage = (poke: any) => localStorage.setItem('myPokemons', poke)

const caughtPokemons = () => JSON.parse(localStorage.getItem('myPokemons') || '[]')

document.addEventListener("DOMContentLoaded", function() {
  const pokemons: CaughtPokemon[] = caughtPokemons();

  pokemons.forEach(pokemon => {
    addPokemonToPokeball(pokemon)
  });

  updatePokeballCounter(pokemons.length);
});

export function openModal () {
  const modal: HTMLElement | null = document.getElementById('pokeball-modal-container');
  modal!.style.display = 'block';
}

export function closeModal () {
  const modal: HTMLElement | null = document.getElementById('pokeball-modal-container');
  modal!.style.display = 'none';
}

export function catchPokemon(customPokemon?: CaughtPokemon) {
  const caughtPokemon: CaughtPokemon = customPokemon ? customPokemon : getPokemonFromDetailValues();
  const localPokeStorage: CaughtPokemon[] = [...caughtPokemons()!, caughtPokemon];

  setInStorage(JSON.stringify(localPokeStorage))
  addPokemonToPokeball(caughtPokemon);
  updatePokeballCounter(localPokeStorage.length);
}

export function removePokemon(pokemonToRemove: number) {
  const localPokeStorage: CaughtPokemon[] = [...caughtPokemons()];

  const pokeItem = localPokeStorage.find(poke => poke.id === pokemonToRemove.toString());
  if (pokeItem) {
    const indexOfPokeToRemove = localPokeStorage.indexOf(pokeItem);
    localPokeStorage.splice(indexOfPokeToRemove, 1);

    setInStorage(JSON.stringify(localPokeStorage))
    removePokemonFromPokeball(pokemonToRemove.toString());
  }
  updatePokeballCounter(localPokeStorage.length);
}

function removePokemonFromPokeball(id: string) {
  const modalList: HTMLElement | null = document.getElementById('pokeball-modal-list');
  const pokemonToRemove: HTMLElement | null = document.getElementById(id);

  modalList!.removeChild(pokemonToRemove!);
}

function addPokemonToPokeball(pokemon: CaughtPokemon) {
  const pokemonElement = document.createElement('div');
  const modalList: HTMLElement | null = document.getElementById('pokeball-modal-list');

  pokemonElement.id = pokemon.id;
  pokemonElement.classList.add('pokemon-item');
  pokemonElement.innerHTML = `
      <img src="${pokemon.image}" alt="${pokemon.name}">
      <p>${pokemon.name}</p>
      <button onclick="Lib.pokeball.removePokemon(${pokemon.id})">Remove</button>
    `;
  modalList!.appendChild(pokemonElement);
}

function updatePokeballCounter(amount: number) {
  document.querySelector('.pokeball-counter')!.innerHTML = amount.toString();
}

function getPokemonFromDetailValues(): CaughtPokemon {
  const PokemonId: string  = document.querySelector('#detail-contents-id')!.innerHTML;
  const PokemonName: string = document.querySelector('#detail-contents-name')!.innerHTML;
  const PokemonImage: string = document.querySelector('#detail-image')!.getAttribute('src') || '';

  return { id: PokemonId, name: PokemonName, image: PokemonImage } as CaughtPokemon;
}