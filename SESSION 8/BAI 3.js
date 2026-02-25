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

function playersByPosition(arr, search) {
    return arr.filter(elem => 
        elem.toLowerCase().includes(search.toLowerCase())
    );
}

displayPlayers(players)
let result = prompt("Nhap vi tri");
let Print = playersByPosition(players , result);

console.log(Print)



