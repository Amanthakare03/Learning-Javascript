let ob={
    name:"aman",
    contact:115343,
    city:"bhopal"
}
localStorage.setItem('userdata',JSON.stringify(ob))
// get the data
let data=JSON.parse(localStorage.getItem('userdata'))
console.log(data)
console.log(data.name)

