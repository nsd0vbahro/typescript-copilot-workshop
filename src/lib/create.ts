import { CaughtPokemon, Pokemon } from '../models/Pokemon';
import { catchPokemon } from './pokeball';

export function openCreateForm(){
    document.getElementById("create-form")!.style.display = 'flex';
    document.getElementById("detail-display")!.style.display = 'none';
    document.getElementById("error-message")!.style.display = 'none';
}

export function createPokemon(){
    const pokemon: Pokemon = getPokemonFromFormValues()
    const caughtPokemon: CaughtPokemon = { id: pokemon.id.toString(), name: pokemon.name, image: './../assets/images/closedPokeball.png'};

    catchPokemon(caughtPokemon);
    resetFormValues();
}

function getPokemonFromFormValues(){
    const name: string = (document.getElementById("create-name") as HTMLInputElement).value;
    const base_experience: string = (document.getElementById("create-base-experience") as HTMLInputElement).value;
    const height: string = (document.getElementById("create-height") as HTMLInputElement).value;
    const weight: string = (document.getElementById("create-weight") as HTMLInputElement).value;
    const pokemon: Pokemon = {
        id: 2001,
        name: name,
        base_experience: parseInt(base_experience),
        height: parseInt(height),
        weight: parseInt(weight),
        sprites: {
            other: {
                "official-artwork": {
                    front_default: ''
                }
            },
            front_default: '',
        },
        abilities: [],
        is_default: true,
        order: 1,
    }
    return pokemon
}

function resetFormValues(){
    (document.getElementById("create-name") as HTMLInputElement).value = '';
    (document.getElementById("create-base-experience") as HTMLInputElement).value = '';
    (document.getElementById("create-height") as HTMLInputElement).value = '';
    (document.getElementById("create-weight") as HTMLInputElement).value = '';
}