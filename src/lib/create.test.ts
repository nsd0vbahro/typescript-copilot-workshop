import { createPokemon, openCreateForm } from './create';
import * as pokeball from './pokeball';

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

let nameInput: HTMLInputElement;
let base_experienceInput: HTMLInputElement;
let heightInput: HTMLInputElement;
let weightInput: HTMLInputElement;

beforeEach(() => {
    nameInput  = document.getElementById("create-name") as HTMLInputElement;
    base_experienceInput  = document.getElementById("create-base-experience") as HTMLInputElement;
    heightInput  = document.getElementById("create-height") as HTMLInputElement;
    weightInput  = document.getElementById("create-weight") as HTMLInputElement;
});

describe('openCreateForm()', () => {
    it('should display the create form and hide the detail component', () => {
        expect(document.getElementById("create-form")!.style.display).toBe('none');
        
        openCreateForm();

        expect(document.getElementById("create-form")!.style.display).toBe('flex');
        expect(document.getElementById("detail-display")!.style.display).toBe('none');
        expect(document.getElementById("error-message")!.style.display).toBe('none');
    });

});

describe('createPokemon()', () => {
    it('should get form values and catch a pokemon', () => {
        const createPokemonSpy = jest.spyOn(pokeball, 'catchPokemon').mockImplementation(() => {});

        // declare test values
        const name: string = 'test';
        const base_experience: string = '22';
        const height: string = '33';
        const weight: string = '44';
        
        // assign test values to form inputs
        nameInput.value = name;
        base_experienceInput.value = base_experience;
        heightInput.value = height;
        weightInput.value = weight;

        const expected = {
            id: "2001",
            name: name,
            image: './../assets/images/closedPokeball.png',
        }
        createPokemon();

        expect(createPokemonSpy).toHaveBeenCalledWith(expected);
    });

    it('should reset all form values', () => {
        nameInput.value = 'test';
        base_experienceInput.value = '22';
        heightInput.value = '33';
        weightInput.value = '44';
    
        jest.spyOn(pokeball, 'catchPokemon').mockImplementation(() => {});
        createPokemon();
    
        expect(nameInput.value).toBe('');
        expect(base_experienceInput.value).toBe('');
        expect(heightInput.value).toBe('');
        expect(weightInput.value).toBe('');
    });
});