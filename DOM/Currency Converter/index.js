async function showdata(){
    let amount=document.getElementById("amount").value;
    let from=document.getElementById("fromCurrency").value;
    let to=document.getElementById("toCurrency").value
    const url = `https://currency-conversion-and-exchange-rates.p.rapidapi.com/convert?from=${from}&to=${to}&amount=${amount}`;
    const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': '7b8e620248msh54da15550d81c19p1cb298jsnbc26c38f4cd9',
		'x-rapidapi-host': 'currency-conversion-and-exchange-rates.p.rapidapi.com',
		'Content-Type': 'application/json'
	}
};

try {
	const response = await fetch(url, options);
	const result = await response.json();
    document.getElementById("result").value = result.result;
    console.log(result);
} catch (error) {
	console.error(error);
}
}