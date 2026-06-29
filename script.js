const quiz = [
{
    question: "Which language is used for web pages?",
    options: ["Python", "Java", "JavaScript", "C++"],
    answer: "JavaScript"
},

{
    question: "Which tag is used for paragraph?",
    options: ["<h1>", "<div>", "<p>", "<table>"],
    answer: "<p>"
},

{
    question: "CSS stands for?",
    options: [
        "Cascading Style Sheets",
        "Creative Style Sheet",
        "Computer Style Sheet",
        "Color Style Sheet"
    ],
    answer: "Cascading Style Sheets"
}
];

let current = 0;
let score = 0;

function loadQuestion() {

    document.getElementById("question").textContent =
        quiz[current].question;

    const answers = document.getElementById("answers");
    answers.innerHTML = "";

    quiz[current].options.forEach(option => {

        const label = document.createElement("label");

        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "answer";
        radio.value = option;

        label.appendChild(radio);

        // Display option as plain text
        label.appendChild(document.createTextNode(" " + option));

        answers.appendChild(label);
        answers.appendChild(document.createElement("br"));
        answers.appendChild(document.createElement("br"));
    });
}

loadQuestion();

function nextQuestion() {

    const selected = document.querySelector('input[name="answer"]:checked');

    if (!selected) {
        alert("Please select an answer.");
        return;
    }

    if (selected.value === quiz[current].answer) {
        score++;
    }

    current++;

    if (current < quiz.length) {
        loadQuestion();
    } else {

        document.querySelector(".quiz").innerHTML = `
            <h2>🎉 Quiz Finished</h2>
            <h3>Your Score: ${score}/${quiz.length}</h3>
        `;
    }
}

async function getJoke() {

    try {
        const response = await fetch("https://official-joke-api.appspot.com/random_joke");
        const data = await response.json();

        document.getElementById("joke").innerHTML =
            `<strong>${data.setup}</strong><br><br>${data.punchline}`;
    }
    catch {
        document.getElementById("joke").innerHTML =
            "Unable to fetch joke. Please check your internet connection.";
    }
}