// fetch: use for api call in javascript(get,post,delete,put,patch )
// application programming interface (api full form)
// http method : get,post,delete,put,patch (use in  browser)
// by defalut use get methode
// promise:  fullfill, pending, reject (3 type of promise)
// fetch()=>promise => async await get->api->server(slow)


// // JASON: javascript object notation

// async function demo(){
//     let response= await fetch("https://jsonplaceholder.typicode.com/comments")
//     let data= await response.json()
//     console.log(data)
//     let apidata=data.map((e)=>`
//        <tr>
//         <td>${e.id}</td>
//         <td>${e.name}</td>
//         <td>${e.email}</td>
//      </tr>
//     ` ).join(" ")
//     let savedata=document.querySelector('#savedata')
//     savedata.innerHTML=apidata


// }
// demo()





