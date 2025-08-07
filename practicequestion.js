//Q1
// let arr=[] 
// let sum=0
// let a=parseInt(prompt("enter a number: "))
// if (i%2==0){        
//         sum+=a
// }
// let b=parseInt(prompt("enter a number: "))
// if (i%2==0){        
//         sum+=b
// }
// let c=parseInt(prompt("enter a number: "))
// if (i%2==0){        
//         sum+=c
// }
// let d=parseInt(prompt("enter a number: "))
// if (i%2==0){        
//         sum+=d
// }
// let e=parseInt(prompt("enter a number: "))
// if (i%2==0){        
//         sum+=e
// }
// let f=parseInt(prompt("enter a number: "))
// if (i%2==0){        
//         sum+=f
// }
// let g=parseInt(prompt("enter a number: "))
// if (i%2==0){        
//         sum+=g
// }
// let h=parseInt(prompt("enter a number: "))
// if (i%2==0){        
//         sum+=h
// }
// let i=parseInt(prompt("enter a number: "))
// if (i%2==0){        
//         sum+=i
// }
// let j=parseInt(prompt("enter a number: "))
// if (i%2==0){        
//         sum+=j
// }
// Arr.push(sum)
// console.log(arr[0])

//q2
let count=0
function counter(a){
    let h1=document.getElementById('head1')
    if(a=='+'){
        count+=5
        h1.textContent=count
    }
    else{
        if(count>0){
            count-=5
            h1.textContent=count
        }
    }
}

//q3
// function fun(){
//     let name=document.querySelector('#name').value
//     // localStorage.setItem('username',name)
//     let email=document.querySelector('#email').value
//     // localStorage.setItem('useremail',email)
//     let contact=document.querySelector('#contact').value
//     // localStorage.setItem('usercontact',contact)
//     let password=document.querySelector('#password').value
//     // localStorage.setItem('userpassword',password)

//     if(name==""){
//         alert("please enter your name")
//         document.querySelector('#name').focus()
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
//     else if(contact==""){
//         alert("please enter your contact")
//         document.querySelector('#contact').focuse()
//         return false
//     }
//     else if(contact.length>10 || contact.length<10){
//         alert("please enter 10 digit number")
//         document.querySelector('#num3').focus()
//         return false
//     }
// }

//q5
function fun1(){
    let name=document.querySelector('#name').value
    localStorage.setItem('username',name)
    let email=document.querySelector('#email').value
    localStorage.setItem('useremail',email)
    let contact=document.querySelector('#contact').value
    localStorage.setItem('usercontact',contact)
    let password=document.querySelector('#password').value
    localStorage.setItem('userpassword',password) 
}
function show(){
    let h=document.querySelectorAll('h1')
    let a=localStorage.getItem('name')
    h[0].textContent=a
    h[0].style.color="blue"
    let b=localStorage.getItem('email')
    h[1].textContent=b
    h[1].style.color="yellow"
    let c=localStorage.getItem('contact')
    h[2].textContent=c
    h[2].style.color="red"
    let d=localStorage.getItem('password')
    h[3].textContent=d
    h[3].style.color="green"
}

//q4