const fvar=document.getElementById('taskbar');
const svar=document.getElementById('lists');

function task(){
if
    (fvar.value==''){
        alert("please enter youre task");
}else{
    let li = document.createElement("li");
    li.textContent=fvar.value;
    
   let dbtn=document.createElement("button");
    dbtn.innerText="delete";
    dbtn.style.marginLeft="20px";
   
    dbtn.onclick=function(){
        svar.removeChild(li);

    };

        li.appendChild(dbtn);

    

 svar.appendChild(li);
}
fvar.value="";
}
function showdata(){
    lists.innerHTML=localStorage.getItem("Data");
}
showdata();