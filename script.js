const caixas=document.querySelectorAll("input");

const lista=document.getElementById("lista");

const contador=document.getElementById("contador");

caixas.forEach(item=>{

item.addEventListener("change",atualizar);

});

function atualizar(){

lista.innerHTML="";

let total=0;

caixas.forEach(item=>{

if(item.checked){

total++;

let li=document.createElement("li");

li.textContent=item.value;

lista.appendChild(li);

}

});

contador.innerHTML=total;

}

function enviarWhatsapp(){

let presentes=[];

caixas.forEach(item=>{

if(item.checked){

presentes.push("• "+item.value);

}

});

if(presentes.length==0){

alert("Escolha pelo menos um presente.");

return;

}

let mensagem="Olá! Escolhi presentear com:%0A%0A";

mensagem+=presentes.join("%0A");

window.open("https://wa.me/5551993680843?text="+mensagem);

}