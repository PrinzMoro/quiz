const div = document.getElementById("quizes");


window.addEventListener("load", () => {
        console.log("Seite wurde geladen");
        fetch("http://localhost:3000/loadQuiz")
            .then(res => res.json())
            .then(data => {
                const names = data.quizzes.map(q => q.name);
                for(let i = 0; i < names.length; i++) {
                    div.innerHTML += `
                        <button>${names[i]}</button>
                    `
                }
            });
        

    });