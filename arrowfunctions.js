//Arrow function to add 2 numbers
var sum=(a,b)=>a+b;
console.log(sum(10,20));
//Arrow function for greeting message
var greet=(name)=>"Hello, " + name+ "!";
console.log(greet("Lucky"));
//Arrow function to check even number
var iseven=(n)=>n%2===0;
console.log(iseven(4));
console.log(iseven(7));
//Arrow function to check number greater than 10
var greaterthanten=(num)=>num>10;
console.log(greaterthanten(15));
console.log(greaterthanten(5));
//Arriw function to compare string lengths
var longstring=(str1,str2)=>{
    if(str1.length>str2.length){
        return str1;
    } else if(str2.length>str1.length){
        return str2;
    } else{
        return "Equal length";
    }
};
console.log(longstring("hello","javascript"));
console.log(longstring("cat","dog"));