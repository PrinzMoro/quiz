const cors = require("cors") //Um den anderen Port zu whitelisten
const express = require("express")
const app = express()


app.use(cors( {
    origin: ["http://localhost:5500", "http://127.0.0.1:5500"]
}))

//get ist zum senden an das Frontend
app.get("/", (req, res) => { //req = request und beinhaltet die informationen die der user vom client schickt, res ist was der server zurückschickt

})


app.get("/message", (req, res) => {
    res.json({ message: "Test"})
})


app.listen(3000, () => {
    console.log("Der Server ist gestartet!");
})

