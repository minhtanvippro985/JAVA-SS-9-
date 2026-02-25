const players = [
    "Messi - Forward",
    "Ronaldo - Forward",
    "Neymar - Forward",
    "De Bruyne - Midfielder",
    "Kante - Midfielder",
    "Van Dijk - Defender",
    "Alisson - GoalKeeper",
];


function displayPlayers(array){
    array.forEach((item) => {
    console.log(`${item}`);
  });
}

displayPlayers(players)