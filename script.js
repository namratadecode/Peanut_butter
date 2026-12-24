
// ==================================
// 1. PAGE NAVIGATION
// ==================================

function goTo(sectionId) {
    document.getElementById(sectionId).scrollIntoView({
        behavior: "smooth"
    });
}


// ==================================
// 2. BEST FRIEND QUIZ
// ==================================

const questions = [
    {
        question: "What is Prince's biggest talent?",
        answers: [
            "Being sarcastic 😂",
            "Annoying everyone",
            "Making dramatic replies",
            "All of the above"
        ],
        correct: 3
    },
    {
        question: "What happens when someone teases Prince?",
        answers: [
            "He stays quiet",
            "He starts teasing back",
            "He writes a formal complaint",
            "He disappears"
        ],
        correct: 1
    },
    {
        question: "What is Prince's official job title?",
        answers: [
            "CEO of Sleeping",
            "Minister of Silence",
            "Professional Bestie Annoyer",
            "King of Seriousness"
        ],
        correct: 2
    }
];

let currentQuestion = 0;
let score = 0;

const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const questionNumber = document.getElementById("questionNumber");
const feedback = document.getElementById("quizFeedback");
const nextButton = document.getElementById("nextQuestion");

function loadQuestion() {
    const q = questions[currentQuestion];

    questionNumber.textContent =
        `QUESTION ${currentQuestion + 1} OF ${questions.length}`;

    questionElement.textContent = q.question;
    answersElement.innerHTML = "";
    feedback.textContent = "";
    nextButton.hidden = true;

    q.answers.forEach((answer, index) => {
        const button = document.createElement("button");

        button.className = "answer-btn";
        button.textContent = answer;

        button.addEventListener("click", () => {
            checkAnswer(index);
        });

        answersElement.appendChild(button);
    });
}

function checkAnswer(selected) {
    const q = questions[currentQuestion];
    const buttons = answersElement.querySelectorAll("button");

    buttons.forEach(button => {
        button.disabled = true;
    });

    if (selected === q.correct) {
        score++;
        feedback.textContent = "Correct! Someone knows himself. 😂";
    } else {
        feedback.textContent =
            "WRONG! Even Prince is disappointed. 😭";
    }

    nextButton.hidden = false;

    if (currentQuestion === questions.length - 1) {
        nextButton.textContent = "See my results →";
    }
}

nextButton.addEventListener("click", () => {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        questionNumber.textContent = "TEST COMPLETED";
        questionElement.textContent =
            `You scored ${score} out of ${questions.length}!`;

        answersElement.innerHTML = "";

        feedback.textContent =
            score === 3
            ? "Miraculously, you know yourself. 👑"
            : "Time to get to know yourself, Prince. 😂";

        nextButton.hidden = false;
        nextButton.textContent = "Read your birthday letter →";

        nextButton.onclick = () => goTo("letter");
    }
});

loadQuestion();


// ==================================
// 3. SECRET BIRTHDAY LETTER
// ==================================

const openLetter = document.getElementById("openLetter");
const letterContent = document.getElementById("letterContent");

openLetter.addEventListener("click", () => {
    letterContent.hidden = false;
    openLetter.textContent = "Letter unlocked 💜";
    openLetter.disabled = true;
    letterContent.scrollIntoView({ behavior: "smooth", block: "nearest" });
});


// ==================================
// 4. BIRTHDAY CELEBRATION
// ==================================

const celebrateBtn = document.getElementById("celebrateBtn");
const finalMessage = document.getElementById("finalMessage");

const confettiSymbols = ["💜", "✨", "🎉", "🎊", "⭐", "💙"];

celebrateBtn.addEventListener("click", () => {

    finalMessage.textContent =
        "Wishing you the happiest birthday, Prince! Stay awesome, stay annoying! 💜";

    celebrateBtn.textContent = "BIRTHDAY MODE ACTIVATED!";

    for (let i = 0; i < 70; i++) {
        const confetti = document.createElement("div");

        confetti.className = "confetti";
        confetti.textContent =
            confettiSymbols[Math.floor(Math.random() * confettiSymbols.length)];

        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.animationDelay = Math.random() * 2 + "s";
        confetti.style.fontSize = (15 + Math.random() * 20) + "px";

        document.body.appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
        }, 5500);
    }
});
