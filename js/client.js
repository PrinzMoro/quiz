const questions = document.getElementById("questions");


function addQuestion() {
    let div = document.createElement("div");

    div.innerHTML = `
        <hr>
        <input type="text" placeholder="Frage"></input>
        <br>
        <br>
        <input type="text" placeholder="Richtige Antwort"></input>
        <br>
        <br>
        <input type="text" placeholder="Falsche Antwort"></input>
        <br>
        <br>
        <input type="text" placeholder="Falsche Antwort 2"></input>
        <br>
        <br>
        <input type="text" placeholder="Falsche Antwort 3"></input>
        <br>
        <hr>
    `

    questions.append(div);
}