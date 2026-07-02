const inp=document.getElementById("inp");
const ctf=document.getElementById("CtoF");
const ftc=document.getElementById("FtoC");
const result=document.getElementById("result");

let num;

function convert(){
    num=inp.value; 
    if(ctf.checked){
        result.textContent=`${((num*1.8)+32).toFixed(2)} °F`;
    }
    else  if(ftc.checked){
        result.textContent=`${((num-32)/1.8).toFixed(2)} °C`;
    }
    else{
        result.textContent=`You must select an option!`;
    }
}