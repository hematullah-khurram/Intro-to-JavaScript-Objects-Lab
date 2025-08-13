import pokemon from './data.js';
console.log(pokemon.length);


const game = {
  party: [],
  gyms: [
    { location: "Pewter City", completed: false, difficulty: 1 },
    { location: "Cerulean City", completed: false, difficulty: 2 },
    { location: "Vermilion City", completed: false, difficulty: 3 },
    { location: "Celadon City", completed: false, difficulty: 4 },
    { location: "Fuchsia City", completed: false, difficulty: 5 },
    { location: "Saffron City", completed: false, difficulty: 6 },
    { location: "Cinnabar Island", completed: false, difficulty: 7 },
    { location: "Viridian City", completed: false, difficulty: 8 },
  ],
  items: [
    { name: "potion", quantity: 4 },
    { name: "pokeball", quantity: 8 },
    { name: "rare candy", quantity: 99 },
  ],
}

console.dir(pokemon, { maxArrayLength: null })

console.log(game)

game.difficulty = "Hard";

const starter = pokemon.find(p => p.starter);
game.party.push(starter);

const extraPokemons = pokemon
  .filter(p => p.type === 'water' || p.hp > 90)  
  .slice(0, 3); 
game.party.push(...extraPokemons);

game.gyms.forEach(gym => {
  if (gym.difficulty < 3) {
    gym.completed = true;
  }
});

const starterIdx = game.party.findIndex(p => p.starter);
const evolutionMap = {
  1: 2,
  4: 5,
  7: 8,
  25: 26,
};
const currentStarter = game.party[starterIdx];
const evolvedNumber = evolutionMap[currentStarter.number];
const evolved = pokemon.find(p => p.number === evolvedNumber);

game.party.splice(starterIdx, 1, evolved);

game.party.forEach(pokemon => {
  console.log(pokemon.name);
});

pokemon
  .filter(p => p.starter)   
  .forEach(p => console.log(p.name));

  game.catchPokemon = function(pokemonObj) {
  
  this.party.push(pokemonObj);
};


const jigglypuff = pokemon.find(p => p.number === 39);
game.catchPokemon(jigglypuff);

game.catchPokemon = function(pokemonObj) {
  this.party.push(pokemonObj);
  const pb = this.items.find(item => item.name === 'pokeball');
  if (pb) pb.quantity--;
};

game.catchPokemon(pokemon.find(p => p.number === 130));

console.log(game.items);

game.gyms.forEach((gym, idx, arr) => {
  if (gym.difficulty < 6) {
    arr[idx].completed = true;
  }
});

game.gymStatus = function() {
  const gymTally = { completed: 0, incomplete: 0 };
  this.gyms.forEach(gym => {
    gym.completed ? gymTally.completed++ : gymTally.incomplete++;
  });
  console.log(gymTally);
};

game.gymStatus();

game.partyCount = function() {
  return this.party.length;
};

console.log( game.partyCount() );

game.gyms.forEach(gym => {
  if (gym.difficulty < 8) {
    gym.completed = true;
  }
});
console.log(game);


