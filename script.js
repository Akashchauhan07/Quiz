const socket = io();

function joinGame(){

const name=document.getElementById("name").value;

socket.emit("join",name);

}

socket.on("start",(q)=>{

showQuestion(q);

});

socket.on("next",(q)=>{

showQuestion(q);

});

socket.on("finish",(scores)=>{

let text="Game Over<br>";

for(let id in scores){

text+=id+" : "+scores[id]+" points<br>";

}

document.getElementById("result").innerHTML=text;

});

function showQuestion(q){

document.getElementById("question").innerHTML=q.question;

let html="";

q.options.forEach((option,index)=>{

html+=`
<button class="option"
onclick="sendAnswer(${index})">
${option}
</button>
`;

});

document.getElementById("options").innerHTML=html;

}

function sendAnswer(ans){

socket.emit("answer",ans);

document.getElementById("options").innerHTML="Waiting for opponent...";

}