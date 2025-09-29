import { useEffect, useState } from 'react';
import '../App.css';
import PokemonList from '../components/pokemonList';

function Home() {
            
    const [pokemons, setPokemons] = useState([]);
    const appName = "App";


    useEffect (() => {
        const fetchPokemons = async () => {

            try {
                const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=5");
                const data = await response.json();
                setPokemons(data.results)
            } catch (error) {
                console.error("Error fetching pokemons:", error);
            }
        }
        fetchPokemons();
    }, []);
    
    return (
        <div>
            <header>
                <h1>{appName}</h1>
            </header>

            <main>
                <PokemonList pokemons={pokemons} />
            </main>
        </div>
    )
}

export default Home;