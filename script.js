let questions = [
    {
        q: "Capital of India?",
        options: ["Mumbai", "Delhi", "Chennai", "Kolkata"],
        answer: "B"
    },
    {
        q: "2 + 2 = ?",
        options: ["3", "4", "5", "6"],
        answer: "B"
    }
];

let index = 0;
let score = 0;

function loadQuestion() {
    let q = questions[index];

    document.getElementById("question").innerText = q.q;

    document.getElementById("btnA").innerText = "A. " + q.options[0];
    document.getElementById("btnB").innerText = "B. " + q.options[1];
    document.getElementById("btnC").innerText = "C. " + q.options[2];
    document.getElementById("btnD").innerText = "D. " + q.options[3];
}

function checkAnswer(ans) {
    if (ans === questions[index].answer) {
        score++;
    }

    index++;

    if (index < questions.length) {
        loadQuestion();
    } else {
        document.getElementById("quiz").innerHTML = "<h2>Quiz Finished!</h2>";
        document.getElementById("result").innerText = "Score: " + score;
    }
}

// THIS LINE IS VERY IMPORTANT
window.onload = loadQuestion;