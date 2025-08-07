//25/06/25

// function: function is block of code use to reusability

// basic syntax:
// function identifire(){
//     code
// }

// 3 types of function
// 1) function declaration
// 2) function defination
// 3) function calling

//user define function: in notebook

// understanding code
// function add(){
//     console.log("inside the function")
// }
// add()  call function for run code in console

// function sub(){
//     let a=parseInt(prompt("enter 1 num:"))
//     let b=parseInt(prompt("enter 2 num:"))
//     console.log(a-b)
// }
// sub()

// write a program print a table of any number
// first function
// function table(){
//     let a=parseInt(prompt("enter a number"))
//     for(let i=1; i<=10; i++)
//         console.log(a*i)
// }
// table()

// second type 
// function cloud(a){
//     console.log(a*a*a)

// }
// cloud(10)

//write a program to check postive or negative using second type

// function sec(a){
//     if(a>0){
//         console.log("pos")
//     }
//     else if(a<0){
//         console.log("neg")
//     }
// }
// let b=parseInt(prompt("enter a number"))
// sec(b)

// //third type of function
// function demo(a){
//     return a+a
// }
// //console.log(demo(10))
// let b=demo(10)
// console.log(b)

// fourth type
// function demo(){
//     let a=prompot("enter a name")
//     return a
// }
// console.log(demo())


// Q what is es6
// Es6 is a verson of javascript which is also known as ECMAScript 2015
// and it is the sixth edition of the ECMAScript language specification standard.
//es6 introducced many new features and syntax improvements to make the language more powerful and easier to use.



//arrow function: 
// basic syntax :
// 1 let fun=  ()=>{return console.log("hii")}
// fun()

// 2 ()=>()
// 3 ()=> 
// 4   =>

// let demo=(a)=>{return a+a}
// console.log(demo(5))

// object ka ander function also pass ex
// let ob={
//     name:"aman",
//     contact:1256644,
//     city:"bhopal",
//     location:function(){
//         alert("mp nagar")
//     },
//     country:()=>{return "india"}
// }
// ob.location()
// console.log(ob.country())
// document.write(ob.country())

// write a program to take 3 input for a user and print multplication of 3 using type 3 function
// function ob(a,b,c)={
//         return n*i;
//     }
// }
//
// let a=parseInt(prompt("enter a 1 number:"))
// let b=parseInt(prompt("enter a 2 number:"))
// let c=parseInt(prompt("enter a 3 number:"))
// console.log(ob.mult(a,b,c))


// write a program to take reduse from the user and print the area of circle using 4 type

// function area(){
//     let r=parseInt(prompt("enter a radius of circle:"))
//     return (3.14*r*r)
// }
// console.log(area())