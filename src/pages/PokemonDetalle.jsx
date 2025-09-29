
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router';

export default function PokemonDetalle() {
  const { id } = useParams();
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchPokemon() {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
        if (!response.ok) throw new Error('No se encontró el Pokémon');
        const data = await response.json();
        setPokemon(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchPokemon();
  }, [id]);

  if (loading) return <div>Cargando...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!pokemon) return null;

  return (
    <div style={{ maxWidth: 500, margin: '2rem auto', padding: 24, background: '#f8f8f8', borderRadius: 16, boxShadow: '0 2px 8px #0001' }}>
      <h1 style={{ textTransform: 'capitalize' }}>{pokemon.name}</h1>
      <img src={pokemon.sprites?.other['official-artwork'].front_default} alt={pokemon.name} style={{ width: 200, height: 200 }} />
      <p><strong>ID:</strong> {pokemon.id}</p>
      <p><strong>Tipo(s):</strong> {pokemon.types.map(t => t.type.name).join(', ')}</p>
      <p><strong>Altura:</strong> {pokemon.height / 10} m</p>
      <p><strong>Peso:</strong> {pokemon.weight / 10} kg</p>
      <div>
        <strong>Habilidades:</strong>
        <ul>
          {pokemon.abilities.map(a => (
            <li key={a.ability.name}>{a.ability.name}</li>
          ))}
        </ul>
      </div> 
    </div>
  );
}
