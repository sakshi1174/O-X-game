const val="https://geocoding-api.open-meteo.com/v1/search?name=Berlin&count=10&language=en&format=json";
fetch(val)
.then(res=> {
if(!res.ok){
    throw new Error("could not fetch");
}

return res.json();

})
.then(data=>console.log(data))
.catch(error=>console.error(error))