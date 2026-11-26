const questions = [
    {
        question: "What is the capital of Nigeria?",
        options: ["Lagos", "Abuja", "Kano", "Ibadan"],
        answer: "Abuja"
    },
    {
        question: "Which language is used to structure web pages?",
        options: ["Python", "Java", "HTML", "C++"],
        answer: "HTML"
    },
    {
        question: "What does CPU stand for?",
        options: [
            "Central Processing Unit",
            "Computer Personal Unit",
            "Central Program Utility",
            "Control Processing User"
        ],
        answer: "Central Processing Unit"
    },
    {
        question: "Which of these is a JavaScript data type?",
        options: ["Boolean", "Website", "Browser", "Keyboard"],
        answer: "Boolean"
    },
    {
        question: "What does CSS control?",
        options: [
            "Database storage",
            "Web page styling",
            "Server security",
            "Internet speed"
        ],
        answer: "Web page styling"
    }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const progressElement = document.getElementById("progress");
const scoreElement = document.getElementById("score");
const resultElement = document.getElementById("result");
const quizElement = document.getElementById("quiz");
const restartBtn = document.getElementById("restartBtn");

function loadQuestion() {
    answered = false;
    nextBtn.disabled = true;

    const current = questions[currentQuestion];

    progressElement.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    questionElement.textContent = current.question;
    optionsElement.innerHTML = "";

    current.options.forEach(option => {
        const button = document.createElement("button");

        button.textContent = option;
        button.className = "option";

        button.addEventListener("click", () => checkAnswer(button, option));

        optionsElement.appendChild(button);
    });

    nextBtn.textContent =
        currentQuestion === questions.length - 1
            ? "Finish Quiz"
            : "Next Question";
}

function checkAnswer(button, selectedAnswer) {
    if (answered) return;

    answered = true;

    const correctAnswer = questions[currentQuestion].answer;
    const buttons = optionsElement.querySelectorAll(".option");

    buttons.forEach(option => {
        option.disabled = true;

        if (option.textContent === correctAnswer) {
            option.classList.add("correct");
        }
    });

    if (selectedAnswer === correctAnswer) {
        score++;
        scoreElement.textContent = `Score: ${score}`;
    } else {
        button.classList.add("wrong");
    }

    nextBtn.disabled = false;
}

nextBtn.addEventListener("click", () => {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
});

function showResult() {
    quizElement.hidden = true;
    progressElement.hidden = true;
    scoreElement.hidden = true;

    resultElement.hidden = false;
    restartBtn.hidden = false;

    resultElement.textContent =
        `Quiz Completed! You scored ${score} out of ${questions.length}.`;
}

restartBtn.addEventListener("click", () => {
    currentQuestion = 0;
    score = 0;

    scoreElement.textContent = "Score: 0";
    scoreElement.hidden = false;
    progressElement.hidden = false;
    quizElement.hidden = false;

    resultElement.hidden = true;
    restartBtn.hidden = true;

    loadQuestion();
});

loadQuestion();