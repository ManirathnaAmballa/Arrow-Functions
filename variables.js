var user="abc";
var user="def";
console.log(user);
var z="10"
{
    console.log(z);
    var a="30";
}
console.log(z);
var user="ramu";
function functionName() {
    console.log(user);
}
functionName()
var a=10;
/*console.log(a);*/
console.log(a);
/*var a=10;*/
var name="abhi";
console.log(name);
var age="21";
console.log(age);
var a1="50";
var a2="50";
console.log(a1,a2);
var m1=45;
var m2=90;
console.log(m1*m2);
var city="hyd";
console.log(city);
var p="10";
var q="20";
console.log(p);
console.log(q);
/*-------------------------*/
let m=30;
let n=40;
console.log(m);
let c;
c=40;
console.log(c);
let d;
d=40;
d=90;
console.log(d);
let e=30;
{
    console.log(e);
}
let v=30;
{
    console.log(v)
    let g=10;
    {
        console.log(g);
    }
}
function greet() {
    console.log("Hello");
}
greet();
function showMessage() {
    console.log("This is a message");
}
showMessage();
function loginfo(){
    console.log("Logging Information");
}
loginfo();
function endgamee(){
    console.log("Game Started");
}
function startgame(){
    console.log("Game Over");
    endgamee();
}
startgame();
function finishtask() {
    console.log("Task Started");
}
function begintask() {
    console.log("Task Finished");
    finishtask();
}
begintask();



function processNumber(num,callback) {
    let res=num*2
    callback(res)

}
function display(val) {
    console.log(val);
}
processNumber(5,display);




var sum=(a,b)=>a+b;
console.log(sum(6,7))

var greet=(name)=>"Hello,"+ name + "!";
console.log(greet("Manirathna"));

var iseven=(num)=>num%2===0;
console.log(iseven(4))
console.log(iseven(9))

var greaterthanten=(num)=>num>10;
console.log(greaterthanten(8));
console.log(greaterthanten(15));





function order(callback) {
    let status = true;

    if (status) {
        console.log("Order Placed Successfully");
        callback();
    } else {
        console.log("Order Failed");
    }
}

function dispatch(callback) {
    let status = true;

    if (status) {
        console.log("Dispatch Successfully");
        callback();
    } else {
        console.log("Dispatch Failed");
    }
}

function shipping(callback) {
    let status = true;

    if (status) {
        console.log("Shipping Successfully");
        callback();
    } else {
        console.log("Shipping Failed");
    }
}

function delivery() {
    console.log("Delivered Successfully");
}

order(() => {
    dispatch(() => {
        shipping(() => {
            delivery();
        });
    });
});


function task1(callback) {
    setTimeout(()=> {
    console.log("Task 1 completed");
    callback();
    },2000);
}
function task2(callback){
    setTimeout(()=>{
    console.log("Task 2 completed");
    callback();
    },3000);
}
function task3(callback){
    setTimeout(()=>{
        console.log("Task 3 completed");
        callback();
     },4000);
}
function task4(callback) {
    setTimeout(()=>{
    console.log("Task 4 completed");
    callback();
    },5000);
}
task1(()=>{
    task2(()=>{
        task3(()=>{
            task4(()=>console.log("All tasks completed"));

        })
    })
})

function happybirthday(username,age) {
    console.log("Happy Birthday to you!");
    console.log("Happy Birthday to you");
    console.log(`Happy Birthday dear you ${username}!`)
    console.log("Happy Birthday to you!");
    console.log(`You are ${age} years old`)
}
happybirthday("Lucky",21);
happybirthday("Kittu",22);
happybirthday("Abhi",21);
happybirthday("Nikki",24);


function add(x,y){
    return x+y;
}
function subtract(x,y) {
    return x-y;
}
function multiply(x,y){
    return x*y;
}
function division (x,y) {
    return x/y;
}
console.log(multiply(2,3));


function iseven(num) {
    return num % 2== 0 ? true:false;
}
console.log(iseven(12));


function isvalidemail(email) {
    return (email.includes("@") ? true:false)

}
console.log(isvalidemail("Bro@fake.com"));
console.log(isvalidemail("Elonmusk.com"));
console.log(isvalidemail("Zuckerburg@Meta.com"));