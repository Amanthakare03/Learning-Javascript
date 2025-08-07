// set timeout- show after 3 sec form
// setTimeout(()=>console.log("Inside Timeout"),3000)

// let frm=document.querySelector('#frm')

// function showfrm(){
//     frm.removeAttribute('style')
// }

// setTimeout(showfrm,3000)

// // setinterval- repate everey 2 sec
// let count=0
// setInterval(()=>{
//     document.querySelector("#show").innerHTML=++count

// },2000)


// use for digital watch
// setInterval(() => {
//     let date= new Date()
//     let time=date.toLocaleTimeString()
//     document.querySelector('#time1').innerHTML=time
// },1000);


// use for stop watch
let c=0
let st
function start(){
    st=setInterval(()=>{
        document.querySelector('#time').innerHTML=c++
    },500)
}
function stop(){
    clearInterval(st)
}


// math module 
console.log(Math.power(2,3));
console.log(Math.sqrt(16));
console.log(Math.cbrt(64));
console.log(Math.PI);
console.log(Math.max(2,8,4,6,65,8,4,8.54,54));
console.log(Math.min(2,5,4,1,54,5.4,78,5));



