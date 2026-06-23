const express = require("express");
const app = express();
const http = require("http").createServer(app);
const io = require("socket.io")(http);

app.use(express.static("public"));

const questions = [
{
question:"What is the capital of India?",
options:["Mumbai","Delhi","Kolkata","Chennai"],
answer:1
},
{
question:"2 + 5 = ?",
options:["5","6","7","8"],
answer:2
},
{
question:"HTML stands for?",
options:[
"Hyper Text Markup Language",
"Home Tool Markup Language",
"Hyper Tool Machine Language",
"None"
],
answer:0
}
];

let players = [];
let scores = {};
let currentQuestion = 0;

io.on("connection",(socket)=>{

socket.on("join",(name)=>{

players.push(socket.id);
scores[socket.id]=0;

socket.emit("joined",name);

if(players.length===2){
io.emit("start",questions[currentQuestion]);
}

});

socket.on("answer",(answer)=>{

if(answer===questions[currentQuestion].answer){
scores[socket.id]+=10;
}

if(Object.keys(scores).length===2){

currentQuestion++;

if(currentQuestion<questions.length){

setTimeout(()=>{
io.emit("next",questions[currentQuestion]);
},1000);

}else{

io.emit("finish",scores);

players=[];
scores={};
currentQuestion=0;

}

}

});

});

http.listen(3000,()=>{
console.log("Server running on port 3000");
});