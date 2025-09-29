import {useState, useReducer} from "react";
import PokemonCard from "./PokemonCard";
import '../App.css';

export default function PokemonList({pokemons}) { 
    
    const [isClicked, setIsClicked] = useState(false);
    const [pokemonsSelected, setPokemonsSelected] = useState([]);


    function handleClickPokemon(pokemonName) {
        const newPokemonsSelected = [...pokemonsSelected, pokemonName];
        setPokemonsSelected(newPokemonsSelected);
    }

    function handDelete(pokemonName) {
        const newPokemonsSelected = pokemonsSelected.filter(name => name !== pokemonName);
        setPokemonsSelected(newPokemonsSelected);
    }

        return (
        <div>
            <div className="pokemon-list"> 
                {pokemons.map((pokemon) => (
                    <PokemonCard 
                    key={pokemon.name} 
                    name={pokemon.name}
                    type={pokemon.type} 
                    image={pokemon.image}
                    onClickPokemon={handleClickPokemon} />
                ))}
            </div>

            <button onClick={() =>setIsClicked(true)}>clickeada</button>
            {isClicked && <p>La lista fue clickeada!</p>}
            <div>
                    <h2>Team Pokemon Selected</h2>
                    <ul>
                    {pokemonsSelected.map((pokemonName) => (
                        <li key={pokemonName} onClick={() => handDelete(pokemonName)}>{pokemonName}</li>
                    ))}
                    </ul>
                    <button onClick={() => setPokemonsSelected([])}>Limpiar Team</button>
            </div>
        </div>
        )
}