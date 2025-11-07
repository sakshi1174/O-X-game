let boxes=document.querySelectorAll('.box');
let rebtn=document.getElementById('r');
let turnO=true;
let winningpatterns=[
  [0,1,2],
  [3,4,5],
  [6,7,8],
  [0,4,8],
  [2,4,6],
  [0,3,6],
  [1,4,7],
  [2,5,8],
];
boxes.forEach(box => {
box.addEventListener('click',()=>{
    if(turnO){
      box.innerText="O";
      turnO=false;
    }else{
    box.innerText="X";
    turnO=true;
    }
    checkwinner();
     box.disabled=true;   
  });
});
function checkwinner(){
for(let pattern of winningpatterns){
  let pos1=boxes[pattern[0]].innerText;
  let pos2=boxes[pattern[1]].innerText;
  let pos3=boxes[pattern[2]].innerText;
  if(pos1!=="" && pos1===pos2 && pos2===pos3){
  setTimeout(() => {alert(pos1+"\t win!!!");},100);
  disabl();
  }; 
};
};
 function disabl(){
  boxes.forEach(box=>{
    box.disabled=true;
  });
 }
  rebtn.addEventListener('click',()=>{
  boxes.forEach(box=>{
    box.innerText="";
    box.disabled=false;
  });
turnO=true;
 });
 