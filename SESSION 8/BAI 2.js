const players = [
    "Messi",
    "Ronaldo",
    "Neymar",
    "De Bruyne",
    "Kante",
    "Van Dijk",
    "Alisson",
];


// function displayPlayers(array){
//     array.forEach((item) => {
//     console.log(`${item}`);
//   });
// }

function getUpperNames(arr){
    return arr.map(name =>{
        return name.toUpperCase()
    })
}
const upperPlayers = getUpperNames(players);
console.log(upperPlayers);