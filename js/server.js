//inkludierungen
const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();   //erstellt/initialisiert das backend
const port = 3000;  //setzt den Port des Backends auf 3000
app.use(cors())     //ermöglicht dass mehrere verschiedene ports ohne gegenseitige blockierung genutzt werden können
app.use(express.json()); //setzt dass Nachrichten Format zwischen backend und Frontend auf json


app.post("/save", (req, res) => {       //erhählt Daten vom Frontend
    let data = JSON.parse(fs.readFileSync("../quizzes/quizzes.json", "utf8"));  //wandelt die JSON daten in JS daten um
    let new_quiz = req.body;    //sind die Daten die vom Frontend gesendet werden

    data.quizzes.push(new_quiz);    //die neuen Daten im Frontend werden im vorher erstellten Array gespeichert

    fs.writeFileSync("../quizzes/quizzes.json", JSON.stringify(data, null, 4)); //mit writeFileSync werden synchron in der .json Datei die neuen Werte hineingeschrieben
    //welche vorher mit stringify in json-Format umgewandelt wurden, 4 ist der Abstand dass es besser leserlich ist
    
})

app.delete("/deleteQuiz", (req, res) => {
    const name = req.body.name;

    //JSON laden
    const data = JSON.parse(fs.readFileSync("../quizzes/quizzes.json", "utf8"));

    //Quiz entfernen
    for (let i = 0; i < data.quizzes.length; i++) {
        if (data.quizzes[i].name === name) {
            data.quizzes.splice(i, 1);
            break;
        }
    }

    // JSON speichern
    fs.writeFileSync("../quizzes/quizzes.json", JSON.stringify(data, null, 4));

    res.json({
        message: "Quiz gelöscht",
        deleted: name
    });
});

app.get("/loadQuiz", (req, res) => {    //sendet Daten ans Frontend
    let data = JSON.parse(fs.readFileSync("../quizzes/quizzes.json", "utf8")); //der inhallt der json wird in eine variable gespeichert
    res.json(data);     //die Variable wird im json Vormat returned
})


//startet das backend mit dem Port 3000 und falls kein fehler kommt wird eine Ausgabe ausgefürt
app.listen(3000, () => {
    console.log("Server gestartet!");
})