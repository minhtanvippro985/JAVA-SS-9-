let names = ["iPhone 15", "Ốp lưng Silicone", "MacBook Pro", "Chuột Logitech", "Bàn phím cơ"];
let prices = [1200, 50, 2500, 80, 150];
let stocks = [10, 0, 5, 20, 0];

let isRunning = true;

while (isRunning) {
    let menu = `--- QUẢN LÝ KHO HÀNG ---
1. Lọc sản phẩm cao cấp (>500)
2. Kiểm định trạng thái dữ liệu (Hết hàng/Giá sàn)
3. Tính tổng giá trị vốn hóa
4. Triển khai chiến dịch chiết khấu (10%)
5. Truy vấn sản phẩm theo từ khóa
6. Báo cáo tình trạng tồn kho
7. Thoát chương trình
---------------------------
Nhập lựa chọn của bạn (1-7):`;

    let choice = prompt(menu);

    switch (choice) {
        case "1":
            let premiumProducts = names.filter((name, index) => prices[index] > 500);
            alert("Sản phẩm cao cấp (>500):\n" + (premiumProducts.join(", ") || "Không có"));
            break;
        
        case "2":
            let hasOutOfStock = stocks.some(s => s === 0);
            let isPriceAboveFloor = prices.every(p => p > 100);
            
            alert(`Kết quả kiểm định:
            - Có sản phẩm hết hàng: ${hasOutOfStock ? "CÓ" : "KHÔNG"}
            - Toàn bộ giá trên 100: ${isPriceAboveFloor ? "ĐÚNG" : "SAI"}`);
            break;

        case "3":
            
            let totalValue = prices.reduce((acc, curr, index) => {
                return acc + (curr * stocks[index]);
            }, 0);
            alert(`Tổng giá trị vốn hóa kho hàng: ${totalValue.toLocaleString()} $`);
            break;
        
        case "4":
            prices = prices.map(p => p * 0.9);
            alert("Đã áp dụng giảm giá 10% cho tất cả sản phẩm!");
            break;

        case "5":
            
            let keyword = prompt("Nhập từ khóa cần tìm:").toLowerCase();
            let results = [];
            names.forEach((name, i) => {
                if (name.toLowerCase().includes(keyword)) {
                    results.push(`${name} - Giá: ${prices[i].toFixed(2)} - Kho: ${stocks[i]}`);
                }
            });
            alert(results.length > 0 ? "Kết quả tìm kiếm:\n" + results.join("\n") : "Không tìm thấy sản phẩm.");
            break;
        
        case "6":
            let report = names.map((name, i) => {
                let status = stocks[i] > 0 ? "Còn hàng" : "Hết hàng";
                return `${name}: ${status} (${stocks[i]})`;
            });
            alert("Báo cáo tồn kho:\n" + report.join("\n"));
            break;
        
        case "7":
            alert("Đang thoát chương trình...");
            isRunning = false;
            break;
        
        default:
            alert("Lựa chọn không hợp lệ. Vui lòng nhập từ 1 đến 7.");
            break;
    }
}