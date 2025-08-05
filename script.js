const pokemonList = document.getElementById("pokemon-list");
const searchInput = document.getElementById("search");
let allPokemon = [];

const getPokemon = async () => {
  for (let i = 1; i <= 50; i++) {
    try {
      const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${i}`);
      const data = await res.json();
      allPokemon.push(data);
      displayPokemon(allPokemon);
    } catch (error) {
      console.error("Failed to fetch Pokémon", error);
    }
  }
};

const displayPokemon = (pokemonArray) => {
  pokemonList.innerHTML = "";
  pokemonArray.forEach(pokemon => {
    const card = document.createElement("div");
    card.classList.add("pokemon-card");
    card.innerHTML = `
      <h3>${pokemon.name.toUpperCase()}</h3>
      <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}" />
      <p>Type: ${pokemon.types.map(t => t.type.name).join(", ")}</p>
    `;
    pokemonList.appendChild(card);
  });
};

searchInput.addEventListener("input", () => {
  const value = searchInput.value.toLowerCase();
  const filtered = allPokemon.filter(p => p.name.includes(value));
  displayPokemon(filtered);
});

getPokemon();
