import { fetchPokemon } from './fetchPokemon';
import fetchMock from 'jest-fetch-mock';

fetchMock.enableMocks();

describe('fetchPokemon', () => {
  beforeEach(() => {
    fetchMock.resetMocks();
  });

  it('returns pokemon data when pokemon exists', async () => {
    fetchMock.mockResponseOnce(JSON.stringify({ name: 'pikachu' }));

    const result = await fetchPokemon('pikachu');

    expect(result).toEqual({ name: 'pikachu' });
    expect(fetchMock.mock.calls.length).toEqual(1);
    expect(fetchMock.mock.calls[0][0]).toEqual('https://pokeapi.co/api/v2/pokemon/pikachu');
  });

  it('throws an error when pokemon does not exist', async () => {
    fetchMock.mockResponseOnce('', { status: 404, statusText: 'Not Found' });
    await expect(fetchPokemon('unknownpokemon')).rejects.toThrow('Pokemon not found');

    expect(fetchMock.mock.calls.length).toEqual(1);
    expect(fetchMock.mock.calls[0][0]).toEqual('https://pokeapi.co/api/v2/pokemon/unknownpokemon');


  });
});
