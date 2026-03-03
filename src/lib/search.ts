import { Pokemon } from '../models/Pokemon';
import { fetchPokemon } from '../services/fetchPokemon';


export async function searchForPokemon() {
    const searchInput: HTMLInputElement | null = document.querySelector('.search-field');
    const value: string = searchInput!.value;
    
    hideCreateForm();
  
    await fetchPokemon(value).then(
      (response: Pokemon) => {
        hideErrormessage();
        updateDetailData(response);
      }
    ).catch(() => {
    	displayErrormessage();
    });
}

function displayErrormessage(){
  //show error-message element
  document.getElementById("error-message")!.style.display = 'flex';
}

function hideErrormessage(){
  //hide error-message element
  document.getElementById("error-message")!.style.display = 'none';
}

function updateDetailData(pokemon: Pokemon){
  //show detail-display element
  document.getElementById("detail-display")!.style.display = 'flex';

  //update detail-contents
  document.getElementById("detail-contents-id")!.innerHTML = pokemon.id.toString();
  document.getElementById("detail-contents-name")!.innerHTML = pokemon.name.toString();
  document.getElementById("detail-contents-xp")!.innerHTML = pokemon.weight.toString()+" xp";
  document.getElementById("detail-contents-height")!.innerHTML = pokemon.height.toString()+" dm";
  document.getElementById("detail-contents-weight")!.innerHTML = pokemon.weight.toString()+" hg";

  //update detail-image
  document.getElementById("detail-image")!.setAttribute("src", pokemon.sprites.other['official-artwork'].front_default);
}

function hideCreateForm(){
  document.getElementById("create-form")!.style.display = 'none';
}

