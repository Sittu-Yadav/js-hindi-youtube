// Date

let mydate = new Date();
// console.log(mydate.toString());
// console.log(mydate.toDateString());
// console.log(mydate.toISOString());
// console.log(mydate.toLocaleDateString()); // -> ye time bhi batata hai 
// console.log(mydate.toLocaleString());
// console.log(typeof mydate);

let myCreatedDate = new Date(2026 , 0 , 30,5,3);  // in java-script month start with zero
console.log(myCreatedDate)
console.log(myCreatedDate.toDateString())
console.log(myCreatedDate.toLocaleString())

let myTimeStamp = Date.now();  // ye exact mili-second mai time bate ga present time
// console.log(myTimeStamp) 

// console.log(myCreatedDate.getTime()); // ye uss date ka mili-second bate ga jo given hai


console.log(Math.floor(Date.now()/1000)) // ye time second mai le aaye ga present time

