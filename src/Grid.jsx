import Card from './Card'

export default function Grid({ cards, onCardClick }) {
    return (
        <div className="cards-container">
            {cards.map(pokemon => <Card pokemon={pokemon.name} id={pokemon.id} key={pokemon.id} image={pokemon.image} onCardClick={onCardClick} />)}
        </div>
    )
}
