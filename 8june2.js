let btn1=document.querySelector('#btn1')
btn1.addEventListener('click',()=>{
    let a=document.body
    if (btn1.textContent=='dark'){
        a.classList.toggle('dark')
        btn1.textContent='light'
    }
    else if(btn1.textContent=='light'){
        a.classList.toggle('dark')
        btn1.textContent='dark'
    }
}
)