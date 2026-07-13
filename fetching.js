/*const url="https://dummyjson.com/quotes"
fetch(url)
.then(res=>res.json())
.then(data=>{
    for(let i=0;i<data.quotes.length;i++){
    console.log("ID:",data.quotes[i].id);
    console.log("Quotes:",data.quotes[i].quote);
    console.log("Author:",data.quotes[i].author);
    }
    Array of objects
});*/
/*const url="https://jsonplaceholder.typicode.com/photos"
fetch(url)
.then(res=>res.json())
.then(data=>{
    for(let i=0;i<data.length;i++){
        console.log(data[i].albumId);
        console.log(data[i].id);
        console.log(data[i].title);
        console.log([i].url);
        console.log(data[i].thumbnailUrl);

    }
});*/
const url="https://pokeapi.co/api/v2/pokemon/ditto"
fetch(url)
.then(res=>res.json())
.then(data=>{
    console.log("Abilities:");
    for(let i=0;i<data.abilities.length;i++){
        console.log(data.abilities[i].ability.name);
    }
 });
