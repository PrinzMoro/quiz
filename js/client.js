const btn = document.getElementById("show");
let get_data = "";

function showQuiz() {
    fetch("http://localhost:3000/message")
        .then(res => res.json())        
        .then(data => { btn.innerText = data.message });
}

