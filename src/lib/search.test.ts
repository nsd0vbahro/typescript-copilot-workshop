import { searchForPokemon } from './search';
import * as fetchPokemon from '../services/fetchPokemon';
import { Pokemon } from '../models/Pokemon';


const mockPokemon: Pokemon = {
    id: 25,
    name: 'pikachu',
    base_experience: 112,
    height: 4,
    is_default: true,
    order: 35,
    weight: 60,
    sprites: {
        front_default: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png',
        other: {
            'official-artwork': {
                front_default: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png'
            }
        }
    },
    abilities: [
        {
            ability: {
                name: 'static',
                url: 'https://pokeapi.co/api/v2/ability/9/'
            },
            is_hidden: false,
            slot: 1
        },
        {
            ability: {
                name: 'lightning-rod',
                url: 'https://pokeapi.co/api/v2/ability/31/'
            },
            is_hidden: true,
            slot: 3
        }
    ],
};


beforeEach(() => {
    document.body.innerHTML = `
    <div class="search-component">
        <img
        class="pokemon-logo"
        src="./../assets/images/pokemonLogo.png"
        />
        
        <div class="search-title">QUERY TOOL</div>
            <form class="search-form" onsubmit="console.log('You clicked submit.'); return false">
                <input class="search-field" type="text" placeholder="Search Pokemon..."/>
                <button class="search-button" type="button" onclick="Lib.search.searchForPokemon()">
                    <i class="fa-solid fa-magnifying-glass fa-lg"></i>
                </button>
                <p id="output"></p>
            </form>  
        <div
        id="error-message"
        class="search-content-left"
        style="display: none"
        >
        The specified Pokemon could not be found
        </div>
        <div id="detail-display" style="display: none">
            <img id="detail-image"/>
            <div id="detail-list" >
                <div id="detail-labels">
                    <div>ID:</div>
                    <div>name:</div>
                    <div>base_experience:</div>
                    <div>height:</div>
                    <div>weight:</div>
                </div>
                <div id="detail-contents">
                    <div id="detail-contents-id"></div>
                    <div id="detail-contents-name"></div>
                    <div id="detail-contents-xp"></div>
                    <div id="detail-contents-height"></div>
                    <div id="detail-contents-weight"></div>
                </div>
            </table>
        </div>
    </div>
    <div id="create-form-component">
        <form id="create-form" style="display: none">
            <input id="create-name" type="text" placeholder="Name"/>
            <input id="create-base-experience" type="text" placeholder="Base Experience"/>
            <input id="create-height" type="text" placeholder="Height"/>
            <input id="create-weight" type="text" placeholder="Weight"/>
            <button id="create-submit" type="button" onclick="Lib.create.createPokemon()">
                SUBMIT 
            </button>
        </form>
    </div>
        `;
});

describe('searchForPokemon()', () => {
    
    it('should fetch a pokemon using the forms input value', async () => {
        const searchInput: HTMLInputElement | null = document.querySelector('.search-field');
        const searchValue: string = 'pikachu';
        searchInput!.value = searchValue;
        const fetchSpy = jest.spyOn(fetchPokemon, 'fetchPokemon').mockReturnValue(Promise.resolve(mockPokemon));

        await searchForPokemon();

        expect(fetchSpy).toHaveBeenCalledWith(searchValue);
    });

    it('should hide error message on successful fetch', async () => {
        const searchInput: HTMLInputElement | null = document.querySelector('.search-field');
        searchInput!.value = 'pikachu';
        const errorMessage = document.getElementById('error-message');
        errorMessage!.style.display = 'flex';
        jest.spyOn(fetchPokemon, 'fetchPokemon').mockReturnValue(Promise.resolve(mockPokemon));

        await searchForPokemon();
        
        expect(errorMessage!.style.display).toBe('none');
    });

    it('should update detail data on successful fetch', async () => {
        const searchInput: HTMLInputElement | null = document.querySelector('.search-field');
        const searchValue: string = 'pikachu';
        searchInput!.value = searchValue;
        const fetchSpy = jest.spyOn(fetchPokemon, 'fetchPokemon').mockReturnValue(Promise.resolve(mockPokemon));

        await searchForPokemon();

        expect(document.getElementById("detail-display")!.style.display).toBe('flex');
        expect(document.getElementById("detail-contents-id")!.innerHTML).toBe(mockPokemon.id.toString());
    });
    
    it('should show error message on unsuccessful fetch', async () => {
        const searchInput: HTMLInputElement | null = document.querySelector('.search-field');
        searchInput!.value = 'faulty input';
        const errorMessage = document.getElementById('error-message');
        jest.spyOn(fetchPokemon, 'fetchPokemon').mockRejectedValueOnce(new Error("errorMessage"));

        await searchForPokemon();

        expect(errorMessage!.style.display).toBe('flex');
    });
});