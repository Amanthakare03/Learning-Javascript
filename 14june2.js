let date=new Date
let dy=document.querySelector('#date')
dy.textContent=date.getDate()
let day=document.querySelector('#day')
let ar=['sun','mon','tue','wed','thurs','fri','sat']
let day1=date.getDay()
day.textContent=ar[day1]
let month=document.querySelector('#month')
month.textContent=date.getMonth()+1
let year=document.querySelector('#year')
year.textContent=date.getFullYear()



