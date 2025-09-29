import React from 'react';

export default function PokemonCard({ name, type, image, onClickPokemon}) {

    console.log("Renderizando pokemon card for:", {name});
    return (
        <div className="pokemon-card" onClick={() => onClickPokemon(name)}>
            <h2>{name}</h2>
            <p>{type} </p>
            <img src={image} alt={`Imagen de ${name}`} />
        </div>
    )
}