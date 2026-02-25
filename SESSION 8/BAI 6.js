const players = [          
    "Messi - Forward - 25 - 15 - 38",
    "Ronaldo - Forward - 30 - 10 - 35",
    "Neymar - Forward - 18 - 20 - 31",
    "De Bruyne - Midfielder - 8 - 25 - 35",
    "Kante - Midfielder - 2 - 5 - 30",
    "Van Dijk - Defender - 5 - 3 - 33",
    "Alisson - Goalkeeper - 0 - 1 - 38",
];

function reportByPosition(playersArray) {
    console.log("BÁO CÁO HIỆU SUẤT THEO VỊ TRÍ");

    const data = playersArray.map(item => {
        const p = item.split(" - ");
        return {
            role: p[1].trim(),
            goals: Number(p[2]),
            assists: Number(p[3]),
            matches: Number(p[4])
        };
    });

   
    const roles = data
        .map(p => p.role)
        .filter((role, index, self) => self.indexOf(role) === index);

    let teamTotalGoals = 0;

    
    roles.forEach(role => {
        const playersInRole = data.filter(p => p.role === role);
        
        const count = playersInRole.length;
        const totalGoals = playersInRole.reduce((sum, p) => sum + p.goals, 0);
        const totalAssists = playersInRole.reduce((sum, p) => sum + p.assists, 0);
        const totalMatches = playersInRole.reduce((sum, p) => sum + p.matches, 0);
        
        const performance = ((totalGoals + totalAssists) / totalMatches).toFixed(2);
        
        teamTotalGoals += totalGoals;

        console.log(`\n${role}:`);
        console.log(`- Số cầu thủ: ${count}`);
        console.log(`- Tổng bàn thắng: ${totalGoals}`);
        console.log(`- Tổng kiến tạo: ${totalAssists}`);
        console.log(`- Tổng số trận: ${totalMatches}`);
        console.log(`- Trung bình hiệu suất/trận: ${performance}`);
    });

    console.log("\n------------------------");
    console.log("Tổng bàn thắng toàn đội : " + teamTotalGoals);
}

reportByPosition(players);