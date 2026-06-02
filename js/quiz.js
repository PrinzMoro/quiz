const question = document.getElementById("question_text");
const answer = document.getElementById("answers");
const search = window.location.search; // "?=0"
const current_quiz = parseInt(search.split('=')[1]); //0
let current_question = 0;
let questions = [];
let richtigeAntwort = "";
let trueAnswers = 0;


window.addEventListener("load", () => {    
        console.log("Seite wurde geladen");         
       
        fetch("http://localhost:3000/loadQuiz")
            .then(res => res.json())
            .then(data => {
                questions = data.quizzes[current_quiz].questions;
                showQuestion();
            });
    });

function showQuestion() {
    
    let q = questions[current_question];
    question.innerText = "Frage: " + q.frage;
    const antworten = [
        q.tAwnser,
        q.fAwnser1,
        q.fAwnser2,
        q.fAwnser3
    ];
    antworten.sort(() => Math.random() - 0.5); //sortiert die Antworten dass die richtige Antwort nicht immer an derselben Stelle ist

    answer.innerHTML = "";
    richtigeAntwort = q.tAwnser;
    antworten.forEach(x => {
        answer.innerHTML += `
            <button class="btn-show" onclick="checkAnswer(this)">${x}</button>
        `
    })
    
}


function nextQuestion() {
    if(current_question < questions.length -1) {
        current_question++;
        showQuestion();
        console.log("2");
    }
    else {
        const content = document.getElementById("content");
        content.innerHTML = `
            <p>Fertig</p>
            <button class="btn-show" onclick="back()">back</button>
            <p>True Answers: ${trueAnswers}</p>
        `

    }
}


function checkAnswer(btn) {
    if (btn.textContent === richtigeAntwort) {
        btn.style.backgroundColor = "green";
        trueAnswers++;
        nextQuestion()
    } else {
        btn.style.backgroundColor = "red";
        nextQuestion()
    }
}


function back() {
    window.location.href = `http://127.0.0.1:5500/html/showQuiz.html`;
}