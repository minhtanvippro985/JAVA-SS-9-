const players = [           
    "Messi - Forward - 25 - 15",
    "Ronaldo - Forward - 30 - 10",
    "Neymar - Forward - 18 - 20",
    "De Bruyne - Midfielder - 8 - 25",
    "Kante - Midfielder - 2 - 5",
    "Van Dijk - Defender - 5 - 3",
    "Alisson - Goalkeeper - 0 - 1",
];

function reportTopPerformers(minPerformance, playersArray) {
    let totalScore = 0;

    const filteredList = playersArray
        .map(function(item) {
            const parts = item.split(" - ");
            const name = parts[0].trim();
            const goals = Number(parts[2]);
            const assists = Number(parts[3]);
            const performance = goals + assists;
            
       
            return { name: name, score: performance };
        })
        .filter(function(player) {
          
            return player.score >= minPerformance;
        });


    filteredList.forEach(function(player) {
        console.log(player.name + ": " + player.score);
        totalScore += player.score;
    });


    console.log("Tổng hiệu suất: " + totalScore);
    return totalScore;
}

console.log("--- Test 1 (30) ---");
reportTopPerformers(30, players);

