//inkludierungen
const express = require("express");  // Librarys importieren
const fs = require("fs");
const cors = require("cors");

const app = express(); // Website
const port = 3000;
app.use(cors())     //ermöglicht dass mehrere verschiedene ports ohne gegenseitige blockierung genutzt werden können
app.use(express.json()); // Datenpakete json gesendet


app.post("/save", (req, res) => {
    let data = JSON.parse(fs.readFileSync("../quizzes/quizzes.json", "utf8"));
    let new_quiz = req.body;    //sind die Daten die vom Frontend welche im body stehen

    data.quizzes.push(new_quiz);

    fs.writeFileSync("../quizzes/quizzes.json", JSON.stringify(data, null, 4));
    
})

app.delete("/deleteQuiz", (req, res) => {
    const name = req.body.name;
    const data = JSON.parse(fs.readFileSync("../quizzes/quizzes.json", "utf8"));

    for (let i = 0; i < data.quizzes.length; i++) {
        if (data.quizzes[i].name === name) {
            data.quizzes.splice(i, 1); //i startcount, 1 deleteCount
            break;
        }
    }

    fs.writeFileSync("../quizzes/quizzes.json", JSON.stringify(data, null, 4));

    res.json({message: "Quiz gelöscht", deleted: name});
});

app.get("/loadQuiz", (req, res) => {
    let data = JSON.parse(fs.readFileSync("../quizzes/quizzes.json", "utf8"));
    res.json(data);
})



app.listen(3000, () => {
    console.log("Server gestartet!");
})