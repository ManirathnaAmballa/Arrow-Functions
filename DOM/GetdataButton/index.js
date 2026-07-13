let btn=document.getElementById("getData");
let container=document.getElementById("cardcontainer");
btn.addEventListener("click",getData);
async function getData(){
    let res=await fetch("https://fakestoreapi.com/products");
    let data=await res.json();
    data.forEach(ele=>{
        let card=document.createElement("div");
        card.className="card";
        card.innerHTML = `
        <h2 class="title">Title:${ele.title}</h2><br>
        <p class="id">ID : ${ele.id}</p><br>
        <img class="image" src="${ele.image}" width="100" height="100"><br>
         <p class="price">Price : ${ele.price}</p>`
        let deletebtn=document.createElement("button");
        deletebtn.innerText="Delete";
        deletebtn.addEventListener("click",()=>{
            card.remove();
        });
        card.appendChild(deletebtn);
        container.appendChild(card);
    });
}