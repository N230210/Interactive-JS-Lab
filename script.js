function explorevariables(){
    let name="campus canteen";
    const price=50;
document.getElementById("variableoutput").innerHTML=
"name:"+name+"<br>price:Rs"+price;
}
document.getElementById("variablebtn").addEventListener("click",explorevariables);