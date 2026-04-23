const quizzes = {
  html: [
    ["HTML stands for?","Hyper Text Markup Language","High Text Machine Language","Hyperlinks Text Mark","Home Tool Markup","a"],
    ["Tag for paragraph?","<div>","<p>","<para>","<text>","b"],
    ["Image tag?","<image>","<pic>","<img>","<src>","c"],
    ["Link tag?","<link>","<href>","<url>","<a>","d"],
    ["Heading tag?","<head>","<title>","<header>","<h1>","d"],
    ["Line break?","<lb>","<break>","<br>","<hr>","c"],
    ["Table tag?","<tab>","<tb>","<table>","<t>","c"],
    ["Form tag?","<input>","<form>","<field>","<data>","b"],
    ["List tag?","<li>","<ul>","<list>","<ol>","b"],
    ["Body tag?","<main>","<body>","<section>","<html>","b"]
  ],
  css: [
    ["CSS used for?","Programming","Database","Structure","Styling","d"],
    ["Full form CSS?","Creative Style System","Color Sheet Style","Code Styling Sheet","Cascading Style Sheets","d"],
    ["Color property?","font-color","text-color","color","bgcolor","c"],
    ["Background property?","bgcolor","color-bg","background","back","c"],
    ["Center text?","align-text","text-align","center-text","text-center","b"],
    ["Border property?","frame","outline-border","border","line","c"],
    ["Font size?","text-size","font-size","size-font","fontsize","b"],
    ["Margin property?","space","gap","margin","padding","c"],
    ["Padding property?","space-inside","padding","margin","gap","b"],
    ["Display flex?","flex:true","set-flex","display:flex","enable-flex","c"]
  ],
  js: [
    ["JS used for?","Cooking","Styling","Structure","Interactivity","d"],
    ["JS stands for?","JavaSource","JavaScript","JustScript","JScript","b"],
    ["Alert function?","alert()","msg()","show()","popup()","a"],
    ["Variable keyword?","let","var","define","int","a"],
    ["Console print?","console.log()","print()","echo()","log()","a"],
    ["Function keyword?","function","fun","define","method","a"],
    ["Array symbol?","[]","{}","()","<>","a"],
    ["Object symbol?","{}","[]","()","<>","a"],
    ["If condition?","if()","when()","check()","condition()","a"],
    ["Loop example?","for()","loop()","repeat()","cycle()","a"]
  ]
};

let currentQuiz = [];
let questionIndex = 0;
let score = 0;

function startQuiz(type){
document.querySelector(".quiz-select").style.display="none";
document.getElementById("quiz-area").style.display="block";
currentQuiz = quizzes[type];
questionIndex = 0;
score = 0;
document.getElementById("quiz-title").innerText = type.toUpperCase()+" Quiz";
showQuestion();
}

function showQuestion(){
let q = currentQuiz[questionIndex];
document.getElementById("question").innerText = (questionIndex+1)+". "+q[0];

let optionsDiv = document.getElementById("options");
optionsDiv.innerHTML="";

for(let i=1;i<=4;i++){
let btn = document.createElement("button");
btn.className="option-btn";
btn.innerText=q[i];
btn.onclick=()=>checkAnswer(["a","b","c","d"][i-1]);
optionsDiv.appendChild(btn);
}
}

function checkAnswer(ans){
if(ans===currentQuiz[questionIndex][5]){
score++;
}
questionIndex++;
if(questionIndex<currentQuiz.length){
showQuestion();
}else{
document.getElementById("quiz-area").innerHTML=
"<h2>Your Score: "+score+"/10</h2><button onclick='location.reload()'>Play Again</button>";
}
}
