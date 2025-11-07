function addnum(num){
    const input=
  document.getElementById("unique");
  input.value+=num;
}

function calculate(){
  const ex=document.getElementById("unique").value;
  try{
  const result=eval(ex);
  document.getElementById("result").innerText=result;
  }catch(error){
    document.getElementById("result").innerText="invalid wxpression";
  }

}
function clrsc(){
    
    document.getElementById("unique").value="";
    document.getElementById("result").value="";
}
