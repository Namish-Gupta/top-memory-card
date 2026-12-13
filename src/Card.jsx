export default function Card({ pokemon, id, image, onCardClick }) {
    const idStart = 'poke';
    return (
        <button type="button" className="card" onClick={() => onCardClick(id)}>
            <img src={image} />
            <h3>{pokemon.charAt(0).toUpperCase() + pokemon.slice(1)}</h3>
        </button>
    )
}