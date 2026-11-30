// ******************************* numbers *************************************

const score = 400;
// console.log(score)

const balance = new Number(100) // -> 100% number hi aaye ga or koi bhi data-type nhi aaye ga
// console.log(balance)
// console.log(balance.toString()) // -> ab ye nuber string ban chuka hai 
// console.log(balance.toString().length) // -> ab ye  string ki length bateye ga  100 ki length 3 hai 
// console.log(balance.toFixed(2)) // -> decimal ke baad kitne zero chiye 2 means 2 zero 

const otherNumber = 23.8966;
// console.log(otherNumber.toPrecision(3)) // -> ye decimal ko round off ker deta hai 

const hundreds = 1000000;
// console.log(hundreds.toLocaleString('en-IN')) // -> ye zero mai commmas lageye ga india ke according

// ************************** Maths *******************************************
// console.log(Math);

// console.log(Math.abs(-4)); // abs means absolute value ye -ve number ko +ve bana dega

// console.log(Math.round(8.3)); // ye decimal hata ke round off ker dega  

// console.log(Math.ceil(8.3)); // ceil means agr decimal hoga too ek number increase  ker dega iska out put 9 aaye ga  

// console.log(Math.floor(8.9)) // ye ceil ka opposite hai ek number decrease ker dega output 8

// console.log(Math.min( 1, 3, 4, 5)) 
// console.log(Math.max( 1, 3, 4, 5)) 

console.log(Math.random()) // iski value hamesha 0 or 1 ke  beech mai aaye gi 

console.log((Math.random() * 10) + 1); // ye formula use kerna se ek number shift ho jaye ga 

console.log(Math.floor(Math.random() * 10) + 1);  // ye use kerna se round off decrease ho jaye ga


const min = 10;
const max = 20;
console.log(Math.floor(Math.random() * (max - min + 1)) + min) // -> important formula value 10 or 20 ke beech ki aaye gi 
