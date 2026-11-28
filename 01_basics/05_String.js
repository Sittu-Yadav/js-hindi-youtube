 const name = "Sittu"
 const repoCount = 50

 // console.log(name + repoCount + "value");

 console.log(`Hello my name is ${name} and my repo count is ${repoCount}`);

 const gameName = new String('hitesh-hc')

 console.log(gameName[0]);
 console.log(gameName.__proto__);
 console.log(gameName.length);
 console.log(gameName.toUpperCase());
 console.log(gameName.charAt(2));
 console.log(gameName.indexOf('t'));

 const newString = gameName.substring(0,4)
 console.log(newString);

 const anotherString = gameName.slice(-8,4)  // negave value include hoti hoti hai  slice mai picche se start hoga 
 console.log(anotherString);

 const newStringOne = "    hitesh    "
 console.log(newStringOne);
 console.log(newStringOne.trim());
//  trim spaces ko remove ker deta hai 


const url = "https://google.com/hitesh%20choudary"
console.log(url.replace('%20' , '-'))
console.log(url.includes('hitesh'))
// ye includes batata hai ki url mai hitesh hai ki nhi 
