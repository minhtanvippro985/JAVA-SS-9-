let students =["Hieu" ,"Duc","An","Nhung","Duong"];
let scores =[5,6,7,8,9];

// students.forEach((value , index , array) => {})

// students.forEach((value , index , array) => {
//     console.log("Gia tri phan tu:" , value);
//     // console.log("Chi so phan tu:", index );
//     // console.log("Mang ban dau" ,array);
// });



//Map
let newscore = scores.map((value,index,arr) => {
    return value ; //để có một mảng map y hệt 
    // return value *2 ;  nhân lên element 2 lần
})
console.log(newscore)

// let newscore = scores.map(value => value*2) cach 2



//filter 

let goodScore = scores.filter(value => value  > 6); // duyệt qua từng phần tử trong mảng 
console.log(goodScore); // nếu là value > true thì mảng sẽ in ra y hệt ban đầu
// muốn tìm nhiều thì dùng filter

// some , every 

let check = scores.some((value , index) => value < 0);
console.log(check);  // some kiểm tra 1 phần



let check2 = scores.every((value , index) => value < 0);
console.log(check2); // every kiểm tra toàn bộ 
console.log(index); // tìm chỗ sai

// find , findindex

let findStudent = students.find(value => value === "Duong");
console.log(findStudent); // không tìm thấy ra undefined 
// muốn tìm 1 người dùng find


let findstudentindex = students.findIndex(value => value === "Duong");
console.log(findstudentindex);



//Reduce 


let totalScore = scores.reduce((accumulative, value , index , arr) => {
    accumulative += value; // cộng tổng các mảng vào 
    console.log("Gia tri dau la : " , accumulative);
    return accumulative;
},0); // số 0 là giá trị khởi tạo  , nếu bỏ 0 thì accumulative thì sẽ là gtri đầu

console.log(totalScore);


//Sort 
//  scores.sort((a , b) => a - b) 
