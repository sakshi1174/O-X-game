

function joke(){
fetch("https://v2.jokeapi.dev/joke/Any?type=single&safe-mode")
.then(res=>res.json())
.then(data=>{
     document.getElementById("jokediv").innerText=data.joke;
})
.catch(err=>{
    document.getElementById("jokediv").innerText="Error fetching joke";
   console.log(err);
});
}

