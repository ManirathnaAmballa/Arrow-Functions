function processNumber(n,callback) {
    let res=n*2;
    callback(res);
}
processNumber(5,function(res) {
    console.log(res);
});


function elements(arr,callback){
    for(let i=0;i<arr.length;i++){
        callback(arr[i]);
    }
}
elements([10,20,30],function(ele) {
    console.log(ele);
});

function sayhello(name,callback) {
    setTimeout(function(){
        callback("Hello, " + name + "!");
    },1000);
}
    sayhello("Lucky",function(message) {
        console.log(message);
    });


 
function checkeven(n,evencallback,oddcallback){
    if(n%2===0) {
        evencallback(n);
    } else {
        oddcallback(n);
    }
}
checkeven(8,function(n) {
    console.log(n+" is Even");
},
function(n) {
    console.log(n+"is odd");
});



function performtasks(n,addcallback,multiplycallback) {
    let res1=addcallback(n);
    let res2=multiplycallback(res1);
    console.log(res2);
}
performtasks(10,function(n) {
    return n+5;
},
function(n){
    return n*2;
});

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



function x() {
    console.log("promise-1...")
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            resolve("Promise-1 success");
        },1500);
     })
}
function y() {
    console.log("promise-2...")
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            resolve("Promise-2 success");
        },2000);
     })
}

function z() {
    console.log("promise-3...")
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            resolve("Promise-3 success");
        },3000);
     })
}
x().then((res)=>console.log(res))
y().then((res)=>console.log(res))
z().then((res)=>console.log(res))

