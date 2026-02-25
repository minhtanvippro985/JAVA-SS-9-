const players = [
    "Messi - Forward",
    "Ronaldo - Forward",
    "Neymar - Forward",
    "De Bruyne - Midfielder",
    "Kante - Midfielder",
    "Van Dijk - Defender",
    "Alisson - GoalKeeper",
];



function getReversedNames(playersArray) {
    //để tách lấy tên của từng cầu thủ
    const namesOnly = playersArray.map(function(item) {
        const parts = item.split(" - ");
        return parts[0].trim();
    });

    // Tạo bản sao và đảo ngược thứ tự (không làm hỏng mảng gốc)
    // Dùng [...namesOnly] hoặc .slice() để copy mảng trước khi reverse
    const reversedList = [...namesOnly].reverse();

    return reversedList;
}


const resultReverse = getReversedNames(players);
console.log(resultReverse);



