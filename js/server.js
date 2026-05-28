const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();
const port = 3000;
app.use(cors())
app.use(express.json());

app.post("/save", (req, res) => {
    let data = JSON.parse(fs.readFileSync("../quizzes/quizzes.json", "utf8"));
    let new_quiz = req.body;

    data.quizzes.push(new_quiz);

    fs.writeFileSync("../quizzes/quizzes.json", JSON.stringify(data, null, 4));
    
})


app.get("/loadQuiz", (req, res) => {
    let data = JSON.parse(fs.readFileSync("../quizzes/quizzes.json", "utf8"));
    res.json(data); 
})

app.listen(3000, () => {
    console.log("Server gestartet!");
})