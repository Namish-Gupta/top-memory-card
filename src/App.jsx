import { useState, useEffect } from 'react'
import './App.css'
import Heading from './Heading'
import Grid from './Grid'

function shuffle(arr) {
    const array = [...arr];
  for (let i = array.length - 1; i > 0; i--) {
    // Pick a random index from 0 to i (inclusive)
    const j = Math.floor(Math.random() * (i + 1));

    // Swap elements at i and j
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function App() {
    const [cards, setCards] = useState([]);
    const [clicked, setClicked] = useState([]);
    const [best, setBest] = useState(0);

    const [finished, setFinished] = useState(false);
    const [gameId, setGameId] = useState(0);

    const randomOffset = Math.floor(Math.random() * 800);
    const url = `https://pokeapi.co/api/v2/pokemon?limit=12&offset=${randomOffset}`;
    useEffect(() => {
        let ignore = false;

        const getCards = async () => {
            try {
                const response = await fetch(url);
                const listData = await response.json();

                const initCards = await Promise.all(
                    listData.results.map(async (entry) => {
                        const res = await fetch(entry.url);
                        const data = await res.json();
                        return {
                            id: data.id,
                            name: data.name,
                            image: data.sprites.front_default
                        };
                    })
                )

                if(!ignore) setCards(initCards);
            }
            catch(error) {
                console.error('Failed to fetch cards:', error);
            }
        }

        getCards();

        return () => {
            ignore = true;
        }
    }, [gameId]);

    const handleCardClick = id => {
        console.log(id);
        if(!clicked.includes(id)) setClicked([...clicked, id]);
        else
        {
            if(clicked.length > best) setBest(clicked.length);
            setClicked([]);
            setFinished(true);
        }
        setCards(cards => shuffle(cards));
    }

    const handleReset = () => {
        setFinished(false);
        setCards([]);
        setGameId(prev => prev + 1);
    }

    return (
        <>
            <Heading score={clicked.length} best={best} />
            {finished ? <button type='button' id='reset' onClick={handleReset}>Reset</button> : <Grid cards={cards} onCardClick={handleCardClick} />}
        </>
    )
}

export default App
