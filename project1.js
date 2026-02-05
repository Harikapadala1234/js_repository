//alert("Welcome to js world")

//variables
//var keyword
var bunty="playing"
console.log(bunty)
var bunty="signing"
console.log(bunty)

//let keyword
let school="nursery"
console.log(school)
school="primary"
console.log(school)

//const keyword
const ground="stadium"
console.log(ground)
//ground="player"
//console.log(ground)



//data type
var a="this is text message"//String
var b=10//Number
Boolean=true,false
console.log(a)
console.log(10,20,30)
console.log(b)
test=10>20//boolean
console.log(test)//false

//in webpage
 document.write("this is javascript text message<br><br>")
 document.write(11221144)
 document.write("<h1>This is Heading tag</h1>")

 let sampleview=null //Null datatype
 console.log(sampleview)//null

 let apple;//undefined data type   
 console.log(apple)//undefined

 let fruits=["apple","mango",55,{name:"Kalyan"}]
 console.log(fruits)
 console.log(fruits.length)
 let arr=[];
 console.log(arr)
 let obj={}
 console.log(obj)
 const games={
    cricket:"Dhoni",
    football:"racer"
 }
console.log(games)

//which type of data it is
console.log(typeof games)
console.log(typeof fruits)
console.log(Array.isArray(fruits))


//operators
 
//Arithmetic operators
var a=6
var b=3
document.write("Addition:",a+b )//9
document.write("substraction: ",a-b)//3
document.write("Multiplication: ",a*b)//18
document.write("Divisor: ",a/b)//2
document.write("Modulus: ",a%b)//0
document.write("Increment post: ",a++)//6
document.write("Increment pre: ",++a)//8
document.write("Decrement post: ",a--)//8
document.write("Decrement pre: ",--a)//6

//conditional statements

var game="Cricket";
let captain="Dhoni";
const tennis="sania";
if(game=="cricket"){
    document.write("Match Captain is ",captain)
}else if(tennis=="Sania"){
document.write("correct<br>")
}else{
    document.write("Nothing is matching<br>")
}

//by using operators
var x=100;
var y=50;
var z=200;
if(x!=y){
    document.write("Green color<br>")
}else if(y>z){
    document.write("Blue color<br>")
}else if(z<x){
    document.write("Yellow color<br>")
}else{
    document.write("All wrong statements<br>")
}

//logical operator AND
if(x==y && y<z){
    document.write("Yes correct answer<br>")
}else{
    document.write("wrong answer<br>")
}

if(x!=y && y<z){
    document.write("Yes correct answer<br>")
}else{
    document.write("wrong answer<br>")
}

if(x==y && y<z){
    document.write("Yes correct answer<br>")
}else if((x+y)<z){
    document.write("Yellow color is printed<br>")
}else{
    document.write("All wrong answers<br>")
}


//Logical or
if((x>z)||(z>y)){
    document.write("z is greater than all<br>")
}


//Tenary Operator
document.write(2+3==6?"Yes Correct answer<br>":"No wrong Answer<br>");

var x=100;
var y=50;
x<y?document.write("color is green<br>"):document.write("color is red<br>")

alert("This is an alert")

prompt("Please enter your name")

confirm("Are you sure")

if(10<20){
    alert("10 less than  20")
}
if(10==20){
    alert("10 less than  20")
}

var woman=confirm("Are you a Woman")
if(woman){
    let name=prompt("Please enter your name")
    document.write("Hello madam, "+name+"Welcome to my page <br>")
}else{
    let name=prompt("please enter your name")
    document.write("Hello sir, "+ name +"Welcome to my page<br>")
}

var a="55";
var b=44;
document.write(typeof a+"<br>")
var z=parseInt(a)
document.write(typeof z+"<br>")
var x=String(b)
document.write(typeof x+"<br>")


//Switch-case

switch(true){
    case 10>20:
        myAnswer="red color"
    break;
    case 20<30:
        myAnswer="green color"
    break;
    case 50>20:
        myAnswer="Black color"
    break;
    case 100==200:
        myAnswer="Orange Color"
    break;
    default:
        myAnswer="none of the above"
    break;
}
document.write(myAnswer)





