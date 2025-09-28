import {useState,} from "react";
import PokemonCard from "./PokemonCard";
import '../App.css';

export default function PokemonList({pokemons}) { 
    
    const [isClicked, setIsClicked] = useState(false);

    console.log("Renderizando pokemon list", {pokemons});

        return <div>
            <div className="pokemon-list"> 
                {pokemons.map((pokemon) => (
                    <PokemonCard 
                    key={pokemon.name} 
                    name={pokemon.name}
                    type={pokemon.type} 
                    image={pokemon.image}
                    onCatch={() => alert(`${pokemon.name} fue atrapado!`)} />
                ))}
            </div>

            <button onClick={() =>setIsClicked(true)}>clickeada</button>
            {isClicked && <p>La lista fue clickeada!</p>}
            </div>
}