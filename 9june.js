// Local storage: find in browser,
// local storage use for store data in user browser
// 10mb data store in storage 
// autodelet nhi hoge
// data store in key:value and type to store in string
// local storage: setItem():insert ,getItem():retrive ,removeItem():delete ,clear():all delete

function store(){
    let name=document.querySelector('#name').value
    localStorage.setItem('username',name)
    let email=document.querySelector('#email').value
    localStorage.setItem('useremail',email)
    let contact=document.querySelector('#contact').value
    localStorage.setItem('usercontact',contact)
    let age=document.querySelector('#age').value
    localStorage.setItem('userage',age)
    let password=document.querySelector('#password').value
    localStorage.setItem('userpassword',password)
}
let a=localStorage.getItem('username')
console.log(a)

localStorage.removeItem('userage')

localStorage.clear()

 
