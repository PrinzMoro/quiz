const questions = document.getElementById("questions");
const entfernen = document.createElement(`button`);

let questionsCounter = 1;

function addQuestion() {
    let div = document.createElement("div");

    div.id = `question${questionsCounter}`;

    div.innerHTML = `
        <button id="frageEntfernen" onclick="deleteQuestion(${questionsCounter});"> Frage entfernen</button>        
        <input type="text" id="q1" class="question" placeholder="Frage"></input>
        <br>
        <br>
        <input type="text" id="t1" class="tAnswer" placeholder="Richtige Antwort"></input>
        <br>
        <br>
        <input type="text" id="f1" class="fAnswer1" placeholder="Falsche Antwort"></input>
        <br>
        <br>
        <input type="text" id="f2" class="fAnswer2" placeholder="Falsche Antwort 2"></input>
        <br>
        <br>
        <input type="text" id="f3" class="fAnswer3" placeholder="Falsche Antwort 3"></input>
        <br>
        <hr>
    `
    questions.append(div);
    questionsCounter++;
}

function Home() {
    window.location.href = `http://127.0.0.1:5500/index.html`;
    }

function check(quizName, questions, tanswers, fanswers1, fanswers2, fanswers3) {
    if(quizName.trim() === ""){
        alert("Don't commit empty inputs!");
        return false;
    }

    if( questions.length < 1){
        alert("Don't add empty Quizzes");
        return false;
    }
    console.log(questions.length);
    for (let i = 0; i < questions.length; i++) {
        if (
            questions[i].value.trim() === "" ||
            tanswers[i].value.trim() === "" ||
            fanswers1[i].value.trim() === "" ||
            fanswers2[i].value.trim() === "" ||
            fanswers3[i].value.trim() === ""
        ) {
            alert("Don't commit empty inputs!");
            return false;
        }
    }
    return true;
}

function deleteQuestion(number){
    let question = document.getElementById(`question${number}`);
    question.remove();
}




function saveQuiz() {


    let questionsArray = [];

    let quizName = document.getElementById("quizName").value
    let questions_save = document.querySelectorAll(".question");
    let tanswer_save = document.querySelectorAll(".tAnswer");
    let fanswer_save1 = document.querySelectorAll(".fAnswer1");
    let fanswer_save2 = document.querySelectorAll(".fAnswer2");
    let fanswer_save3 = document.querySelectorAll(".fAnswer3");



    if (!check(quizName, questions_save, tanswer_save, fanswer_save1, fanswer_save2, fanswer_save3)) {
        return;
    }

    fetch("http://localhost:3000/loadQuiz")
            .then(res => res.json())
            .then(data => {
                console.log(data);
            });

     for (let i = 0; i < questions_save.length; i++) {

        questionsArray.push({
            frage: questions_save[i].value,
            tAwnser: tanswer_save[i].value,
            fAwnser1: fanswer_save1[i].value,
            fAwnser2: fanswer_save2[i].value,
            fAwnser3: fanswer_save3[i].value
        });

    }
    
            fetch("http://localhost:3000/save", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({

                    name: quizName,
                    questions: questionsArray
                })
            })

        Home()
        alert("Quiz wurde erstellt!");

    

    

}