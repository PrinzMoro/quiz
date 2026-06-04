const div = document.getElementById("quizes");
let neuesQuiz = [];



window.addEventListener("load", () => {    //wird aufgerufen bei jedem refresh
        console.log("Seite wurde geladen");         
        //mit Fetch bekommt/sendet man daten ans backend welche im json format gesendet werden es gibt POST und get POST wenn du daten ans Backend senden willst und GET wenn du daten bekommen willst
        fetch("http://localhost:3000/loadQuiz")    //ist ein fetch der GET Art und bekommt daten vom Backend
            .then(res => res.json())
            .then(data => {
                const names = data.quizzes.map(q => q.name);    //die Daten aus dem Backend werden in ein Array verpackt
                for(let i = 0; i < names.length; i++) {     //Das Array wird durchgegangen und für jedes Element wird ein neuer Button erstellt
                    div.innerHTML += `
                        <div id="div${i}" class="quizzesDiv">
                            <button class="btn-quiz" onclick ="redirect(${i});">${names[i]}</button>
                            <button class="deleteButton" onclick="deleteQuiz('${names[i]}', ${i})">delete</button>
                        </div>                      
                        
                    `
                }
            });
    });


function deleteQuiz(name) {
        
    fetch("http://localhost:3000/deleteQuiz", {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name })
    });



            
}


function redirect(id) {
    window.location.href = `http://127.0.0.1:5500/html/quiz.html?=${id}`;
}

