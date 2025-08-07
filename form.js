// function fun(){
//     let val=parseInt(document.querySelector('#num1').value)
//     let val2=parseInt(document.querySelector('#num2').value)
//     let h1=document.querySelector('#ans')
//     h1.textContent=(val)+(val2)
//     return false
// }

//print value of 5 input on button click on screen
// function fun1(){
//     let val=parseInt(document.querySelector('#num1').value)
//     let val2=parseInt(document.querySelector('#num2').value)
//     let val3=parseInt(document.querySelector('#num3').value)
//     let val4=parseInt(document.querySelector('#num4').value)
//     let val5=parseInt(document.querySelector('#num5').value)
//     let h=document.querySelector('h1')
//     h1[0].textContent=val
//     h1[1].textContent=val2
//     h1[2].textContent=val3
//     h1[3].textContent=val4
//     h1[4].textContent=val5

//     return false
//}

// function validata(){
//     let name=document.querySelector('#num1').value
//     let city=document.querySelector('#num2').value
//     let contact=document.querySelector('#num3').value
//     let age=document.querySelector('#num4').value
//     let email=document.querySelector('#email').value
//     let password=document.querySelector('#password').value
//     if(name==""){
//         alert("please enter your name")
//         document.querySelector('#num1').focus()
//         return false
//     }
//     else if(city==""){
//         alert("please enter your city")
//         document.querySelector('#num2').focus()
//         return false
//     }
//     else if(contact==""){
//         alert("please enter your contact")
//         document.querySelector('#num3').focuse()
//         return false
//     }
//     else if(contact.length>10 || contact.length<10){
//         alert("please enter 10 digit number")
//         document.querySelector('#num3').focus()
//         return false
//     }
//     else if(isNaN(contact)){
//         alert("please enter contact in digit")
//         document.querySelector('#num3').focus()
//         return false

//     }
//     else if(age.length>3 || age==""){
//         alert("please enter your valid age")
//         document.querySelector('#num4').focus()
//         return false
//     }
//     else if(isNaN(age)){
//         alert("please enter age in digit")
//         document.querySelector('#num4').focus()
//         return false
//     }
//     else if(email==""){
//         alert("please enter your email")
//         document.querySelector('#email').focus()
//         return false
//     }
//     else if(!(email.includes('@'))) {
//         alert("please enter valid email")
//         document.querySelector('#email').focus()
//         return false
//     }
//     else if(!(email.includes('gmail.com'))|| (email.includes('yahoo.com'))){
//         alert("please enter valid email")
//         document.querySelector('#email').focus()
//         return false
//     }
//     else if(password==""){
//         alert("please enter your password")
//         document.querySelector('#password').focus()
//         return false
//     }
//     else if(!(password.match(/['@#^%']/))){
//         alert("please enter strong password")
//         document.querySelector('#password').focus()
//         return false
//     }

// } 

// using addeventlisterner in javascript tu remove to right html code onclick
// let btn=document.querySelector('#btn')
// btn.addEventListener('dblclick',function(){
//     alert("working")

// })