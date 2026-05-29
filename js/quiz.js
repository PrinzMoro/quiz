const question = document.getElementById("question_text");
const answer = document.getElementById("answers");
const search = window.location.search; // "?=0"
const current_quiz = search.split('=')[1]; //0

window.addEventListener("load", () => {    
        console.log("Seite wurde geladen");         
       
        fetch("http://localhost:3000/loadQuiz")
            .then(res => res.json())
            .then(data => {
                const questions = data.quizzes[current_quiz].questions;
                const q = questions[0];
                question.innerText = "Frage: " + q.frage;

                const antworten = [
                    q.tAwnser,
                    q.fAwnser1,
                    q.fAwnser2,
                    q.fAwnser3
                ];

                antworten.sort(() => Math.random() - 0.5); //sortiert die Antworten dass die richtige Antwort nicht immer an derselben Stelle ist

                antworten.forEach(x => {
                    answer.innerHTML += `
                        <button>${x}</button>
                    `
                })
            });
    });