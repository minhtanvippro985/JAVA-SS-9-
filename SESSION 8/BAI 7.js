const squad = [
    ["Nguyen Van A", 10, "FW"],
    ["Tran Van B", 5, "MF"],
    ["Le Van C", 2, "DF"],
    ["Pham Van D", 12, "FW"],
    ["Hoang Van E", 0, "GK"],
    ["Dang Van F", 7, "MF"]
];
let choice = 0;

do{
    choice = prompt("Nhập lựa chọn của bạn \n 1.Xem danh sách cầu thủ \n 2.Tìm kiếm \n 3.Lọc theo vị trí \n 4.Thống kê bàn thắng \n 5.Kiểm tra hiệu suất");
    switch(choice){
        case "1" :
            squad.forEach(player => {
                console.log(`Cầu thủ ${player[0]} (${player[2]}) , ghi được ${player[1]} bàn `);
            });
            break;
        case "2":
            let findName = prompt("Nhập tên cầu thủ cần tìm:").trim();
            const findResult = squad.find(p => p[0].toLowerCase() === findName.toLowerCase());
            if(findResult) {
                console.log(`Tìm thấy: ${findResult[0]} | Vị trí: ${findResult[2]} | Bàn thắng: ${findResult[1]}`);
            } else {
                console.log("Không tìm thấy cầu thủ này.");
            }
            break;
        case "3" :
            let pos = prompt("Nhập vị trí muốn lọc (FW , MF , DF , GK) :").toUpperCase()
            const filtered = squad.filter(p => p[2] === pos );
            console.log(`Các cầu thủ vị trí ${pos}`);
            if(filtered.length > 0){
                console.log(filtered)
            }else{
                console.log("Không có ai có vi trí", pos);
            }
            break;
        case "4":
            const totalGoals = squad.reduce((sum, p) => sum + p[1], 0);
            console.log(`Tổng số bàn thắng của cả đội: ${totalGoals}`);
            break;
        case "5":
            console.log("--- Cầu thủ hiệu suất cao (> 8 bàn) ---");
            const stars = squad.filter(p => p[1] > 8);
            console.table(stars);
            break;

        case "0":
            console.log("Tạm biệt!");
            break;

        default:
            console.log("Lựa chọn không hợp lệ, vui lòng nhập từ 0-5.");
    }
}while(choice != 0);