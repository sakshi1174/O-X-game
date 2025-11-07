const sbox = document.getElementById("search");
const mbox = document.getElementById("tasklist");
const ul = document.getElementById("ullist");

function add() {
    if (sbox.value === '') {
        alert("must fil");
    }
    let svalue = sbox.value;
    console.log(svalue);
    //the next line code is wrong bcz the innerhtml is used to overwrite the content 
    // so when you want to replace old value you use innerhtml otherwise use appendchild
    // document.getElementById("tasklist").innerHTML = svalue;

    let list = document.createElement("li");
    list.textContent = svalue;
    ul.appendChild(list);
    document.getElementById("search").value = "";
}

