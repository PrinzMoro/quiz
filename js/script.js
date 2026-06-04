const div = document.getElementById("quizes");
let neuesQuiz = [];



window.addEventListener("load", () => {    //wird aufgerufen bei jedem refresh
        console.log("Seite wurde geladen");         
        fetch("http://localhost:3000/loadQuiz")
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
    //Delete aus script.js mit KI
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

