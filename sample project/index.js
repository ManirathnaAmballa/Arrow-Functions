function showdata(){
    let input=document.getElementById("city")
    getData(input.value)

}
async function getData(city){
const url = `https://open-weather13.p.rapidapi.com/city?city=${city}&lang=EN`;
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': '7b8e620248msh54da15550d81c19p1cb298jsnbc26c38f4cd9',
		'x-rapidapi-host': 'open-weather13.p.rapidapi.com',
		'Content-Type': 'application/json'
	}
};
try {
	const response = await fetch(url, options);
	const result = await response.json();
    displayData(result.main.temp);
} catch (error) {
	console.error(error);
}
}
function displayData(data){
    let container=document.getElementById("main")
    container.innerHTML=`
    <h3>Temperature:${data}</h3>`



}