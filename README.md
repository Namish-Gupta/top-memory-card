# Memory Card Game

A Pokémon-themed Memory Card game built with React and Vite as part of [The Odin Project](https://www.theodinproject.com/) React curriculum.

Find it live here: [Game](https://top-memory-card-kk6k.netlify.app/).

Test your memory by clicking on each Pokémon card **only once**. After every click, the cards shuffle into a new order. Clicking the same Pokémon twice resets your current score!

## Features

- **Dynamic API Data:** Fetches Pokémon names and sprites asynchronously from [PokéAPI](https://pokeapi.co/).
- **Shuffle on Every Click:** Randomizes the card grid after every selection using the Fisher-Yates shuffle algorithm.
- **Score Tracking:** Tracks both your **Current Score** and **Best Score** across rounds.
- **Fresh Rounds on Reset:** Resets the game state and fetches a brand-new set of random Pokémon when starting a new round.
- **Accessible Controls:** Each card is rendered as a native `<button>` element for keyboard navigation and click handling.

## Built With

- **React** (Hooks: `useState`, `useEffect`, derived state)
- **Vite**
- **CSS3**
- **PokéAPI**

## Getting Started

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) and `npm` installed.

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/<your-username>/<your-repo-name>.git
   cd <your-repo-name>
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open the local URL shown in your terminal (usually `http://localhost:5173`).

## What I Learned

- Managing asynchronous API calls inside `useEffect` with cleanup flags to handle React Strict Mode safely.
- Fetching multiple endpoints in parallel using `Promise.all`.
- Lifting state up to coordinate game logic (scoring, shuffling, and resetting) from a single source of truth.
- Avoiding redundant state by deriving values like the current score directly from existing state.
- Updating arrays immutably in React so components re-render reliably.

## Acknowledgements

- [The Odin Project](https://www.theodinproject.com/) for the project specification.
- [PokéAPI](https://pokeapi.co/) for the Pokémon data and sprites.