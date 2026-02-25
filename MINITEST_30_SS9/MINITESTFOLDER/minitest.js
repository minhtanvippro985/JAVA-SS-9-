let orders = ["Đơn hàng A" ,"Đơn hàng B","Đơn hàng C","Đơn hàng D"];
let revenues = [1500,2800,1200,-500,3200];


let reporter = orders.map((order,index) => {
    return `${order} mang về ${revenues[index]} USD`
});

let filteredRev = revenues.filter(Rev => Rev > 0);
console.log(filteredRev)
let totalRev = filteredRev.reduce((sum, elem) => sum + elem, 0);
        
console.log(`Tổng Chi phí là ${totalRev}`);
console.log(reporter)