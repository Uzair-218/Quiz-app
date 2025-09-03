// Config
const QUESTION_TIME = 20;

// Questions
const questions = [
  {
    question: "Which type of JavaScript language is?",
    answers: ["Object-Oriented", "Object-Based", "Assembly-language", "High-level"],
    correct: 1
  },
  {
    question: "Which symbol is used for comments in JavaScript?",
    answers: ["//", "/* */", "#", "<!-- -->"],
    correct: 0
  },
  {
    question: "Which company developed JavaScript?",
    answers: ["Microsoft", "Netscape", "Sun Microsystems", "Oracle"],
    correct: 1
  },
  {
    question: "Inside which HTML element do we put the JavaScript?",
    answers: ["<script>", "<javascript>", "<js>", "<code>"],
    correct: 0
  },
  {
    question: "Which method is used to parse a string to an integer in JavaScript?",
    answers: ["parseInt()", "parseInteger()", "Number()", "toInteger()"],
    correct: 0
  },
  {
    question: "Which of the following is a JavaScript data type?",
    answers: ["String", "Boolean", "Undefined", "All of the above"],
    correct: 3
  },
  {
    question: "What is the default value of an uninitialized variable in JavaScript?",
    answers: ["null", "0", "undefined", "NaN"],
    correct: 2
  },
  {
    question: "Which keyword is used to declare a variable in JavaScript?",
    answers: ["var", "let", "const", "All of the above"],
    correct: 3
  },
  {
    question: "How do you write 'Hello World' in an alert box?",
    answers: ["msg('Hello World');", "alert('Hello World');", "alertBox('Hello World');", "console.log('Hello World');"],
    correct: 1
  },
  {
    question: "Which operator is used to assign a value to a variable?",
    answers: ["-", "x", "=", "=="],
    correct: 2
  }
];

// State
let currentQuestionIndex = 0;
let score = 0;
let timeLeft = QUESTION_TIME;
let timer;

// Elements
const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const nextBtn = document.getElementById("next-btn");
const quizBox = document.getElementById("quiz-box");
const resultBox = document.getElementById("result-box");
const scoreEl = document.getElementById("score");
const progressEl = document.getElementById("progress");
const timerEl = document.getElementById("timer");

// Start Quiz
function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  quizBox.classList.remove("hidden");
  resultBox.classList.add("hidden");
  showQuestion();
}

// Show Question
function showQuestion() {
  resetState();
  let currentQuestion = questions[currentQuestionIndex];
  questionEl.textContent = currentQuestion.question;
  progressEl.textContent = `Question ${currentQuestionIndex + 1} of ${questions.length}`;

  currentQuestion.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.textContent = answer;
    button.className = "w-full bg-gray-100 py-3 rounded-lg hover:bg-indigo-100 transition";
    button.addEventListener("click", () => selectAnswer(index));
    answersEl.appendChild(button);
  });

  startTimer();
}

// Reset state for next question
function resetState() {
  clearInterval(timer);
  timeLeft = QUESTION_TIME;
  timerEl.textContent = `${QUESTION_TIME}s`;
  nextBtn.classList.add("hidden");
  answersEl.innerHTML = "";
}

// Timer logic
function startTimer() {
  timer = setInterval(() => {
    timeLeft--;
    timerEl.textContent = timeLeft + "s";
    if (timeLeft <= 0) {
      clearInterval(timer);
      autoMove();
    }
  }, 1000);
}

// Handle answer selection
function selectAnswer(index) {
  clearInterval(timer);
  let correct = questions[currentQuestionIndex].correct;
  const buttons = answersEl.querySelectorAll("button");

  buttons.forEach((btn, i) => {
    btn.disabled = true;
    if (i === correct) {
      btn.classList.add("bg-green-400", "text-white");
    } else if (i === index) {
      btn.classList.add("bg-red-400", "text-white");
    }
  });

  if (index === correct) {
    score++;
  }

  nextBtn.classList.remove("hidden");
}

// Auto move on timeout
function autoMove() {
  selectAnswer(-1); // no answer selected
  nextBtn.classList.remove("hidden");
}

// Next button click
nextBtn.addEventListener("click", () => {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
});

// Show final result
function showResult() {
  quizBox.classList.add("hidden");
  resultBox.classList.remove("hidden");
  scoreEl.textContent = `You got ${score} out of ${questions.length} correct.`;
}

// Start quiz immediately
startQuiz();
