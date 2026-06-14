const questions = [
    {
        question: "What does HTML stand for?",
        answers: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Tool Markup Language",
            "Home Text Markup Language"
        ],
        correct: 0
    },
    {
        question: "Which language is used for styling web pages?",
        answers: [
            "HTML",
            "Python",
            "CSS",
            "Java"
        ],
        correct: 2
    },
    {
        question: "Which language is used for web interactivity?",
        answers: [
            "JavaScript",
            "CSS",
            "SQL",
            "C++"
        ],
        correct: 0
    },
    {
        question: "Which company developed JavaScript?",
        answers: [
            "Google",
            "Netscape",
            "Microsoft",
            "Apple"
        ],
        correct: 1
    }
];

let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const nextBtn = document.getElementById("next-btn");
const submitBtn = document.getElementById("submit-btn");
const resultEl = document.getElementById("result");
const scoreEl = document.getElementById("score");
const restartBtn = document.getElementById("restart-btn");
const quizEl = document.getElementById("quiz");

function loadQuestion() {
    selectedAnswer = null;

    const q = questions[currentQuestion];
    questionEl.textContent = q.question;
    answersEl.innerHTML = "";

    q.answers.forEach((answer, index) => {
        const btn = document.createElement("button");
        btn.classList.add("answer");
        btn.textContent = answer;

        btn.addEventListener("click", () => {
            document
                .querySelectorAll(".answer")
                .forEach(b => b.classList.remove("selected"));

            btn.classList.add("selected");
            selectedAnswer = index;
        });

        answersEl.appendChild(btn);
    });

    if (currentQuestion === questions.length - 1) {
        nextBtn.style.display = "none";
        submitBtn.style.display = "inline-block";
    } else {
        nextBtn.style.display = "inline-block";
        submitBtn.style.display = "none";
    }
}

function checkAnswer() {
    if (selectedAnswer === questions[currentQuestion].correct) {
        score++;
    }
}

nextBtn.addEventListener("click", () => {
    if (selectedAnswer === null) {
        alert("Please select an answer.");
        return;
    }

    checkAnswer();
    currentQuestion++;
    loadQuestion();
});

submitBtn.addEventListener("click", () => {
    if (selectedAnswer === null) {
        alert("Please select an answer.");
        return;
    }

    checkAnswer();

    quizEl.style.display = "none";
    resultEl.classList.remove("hidden");

    scoreEl.textContent =
        `${score} / ${questions.length}`;
});

restartBtn.addEventListener("click", () => {
    currentQuestion = 0;
    score = 0;

    resultEl.classList.add("hidden");
    quizEl.style.display = "block";

    loadQuestion();
});

loadQuestion();