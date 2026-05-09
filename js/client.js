const questions = document.getElementById("questions");


function addQuestion() {
    let div = document.createElement("div");

    div.innerHTML = `
        <hr>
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
}


function saveQuiz() {


    let questionsArray = [];

    let quizName = document.getElementById("quizName").value
    let questions_save = document.querySelectorAll(".question");
    let tanswer_save = document.querySelectorAll(".tAnswer");
    let fanswer_save1 = document.querySelectorAll(".fAnswer1");
    let fanswer_save2 = document.querySelectorAll(".fAnswer2");
    let fanswer_save3 = document.querySelectorAll(".fAnswer3");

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
            /*
            quizzes: [
                {
                    name: quizName,
                    questions: questionsArray
                }
            ]
                */
            name: quizName,
            questions: questionsArray
        })
    })
}