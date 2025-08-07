//27/06/25
//dom in notebook


let a=document.getElementById('head1')
console.log(a) //it is show in console
a.textContent="inside js" //it is change html h1 and show in window

let b=document.getElementById('head2')
b.innerHTML="<i>inside js 2</i>"

let c=document.getElementsByClassName('head3') // classname use array
c[0].textContent="inside js 3"
c[1].textContent="js 4"

let d=document.getElementsByTagName('h3') // tagname use array
console.log(d)
d[0].textContent="js 5"


