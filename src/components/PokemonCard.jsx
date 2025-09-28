import React from 'react';

export default function PokemonCard({ name, type, image, onCatch}) {

    console.log("Renderizando pokemon card for:", {name});
    return (
        <div className="pokemon-card" onClick={onCatch}>
            <h2>{name}</h2>
            <p>{type} </p>
            <img src={image} alt={`Imagen de ${name}`} />
        </div>
    )
}