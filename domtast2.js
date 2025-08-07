
// let ul=document.querySelectorAll('li')
// for(let i in ul){
//     if(i%2==0){
//         ul[i].style.backgroundcolor="yellow"
//     }
// }

let count=0
function counter(a){
    let h1=document.getElementById('head1')
    a+=5
    if(a=='+'){
        count++
        h1.textContent=count
    }
    else{
        if(count>0){
            count--
            h1.textContent=count
        }
    }
    if(count%2!=0){
    h1.style.color="red"
}
else{
    h1.style.color="black"
}
}


