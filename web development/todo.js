const inpfd = document.getElementById("taskInput");
const taslfd = document.getElementById("taskList");

function addTask(){
  if(inpfd.value==''){
    alert("this must  be field");
  }
  else{
    let li= document.createElement("li");
    li.innerHTML= inpfd.value;
    let deletebtn=document.createElement("button");
    deletebtn.innerText="x";
    deletebtn.onclick=function(){
      taslfd.removeChild(li)
    }
   taslfd.appendChild(li);
   li.appendChild(deletebtn)
  }  
  inpfd.value='';
}

