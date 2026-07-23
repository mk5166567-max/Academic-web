let currentQuestions = [];
let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const feedbackEl = document.getElementById("feedback");
const nextBtn = document.getElementById("next-btn");
const retryBtn = document.getElementById("retry-btn");
const progressEl = document.getElementById("quiz-progress");
const subjectGrid = document.getElementById("subject-grid");
const quizArea = document.getElementById("quiz-area");
const startButtons = document.querySelectorAll(".start-btn");

function shuffleArray(items) {
  const copiedItems = [...items];
  for (let i = copiedItems.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copiedItems[i], copiedItems[j]] = [copiedItems[j], copiedItems[i]];
  }
  return copiedItems;
}

function buildQuizQuestions(subject, chapter) {
  const templates = [
    {
      question: `Which term is most closely related to ${chapter} in ${subject}?`,
      options: [`${chapter} concept`, "Color", "Music", "Weather"],
      answer: `${chapter} concept`,
    },
    {
      question: `Which of these is a core idea in ${chapter}?`,
      options: ["Main principle", "Holiday", "Song", "Cloud"],
      answer: "Main principle",
    },
    {
      question: `Which option best matches ${chapter} in ${subject}?`,
      options: ["Key topic", "Furniture", "Ocean", "Fire"],
      answer: "Key topic",
    },
    {
      question: `What should a student review while preparing for ${chapter}?`,
      options: ["Definitions", "Shoes", "Lunch", "Traffic"],
      answer: "Definitions",
    },
    {
      question: `Which choice is the strongest study focus for ${chapter}?`,
      options: ["Practice questions", "Rain", "Mirror", "Stone"],
      answer: "Practice questions",
    },
  ];

  return Array.from({ length: 15 }, (_, index) => {
    const template = templates[index % templates.length];
    return {
      question: `${template.question} (${index + 1}/15)`,
      options: [...template.options],
      answer: template.answer,
    };
  });
}

function renderQuestion() {
  const current = currentQuestions[currentQuestion];
  questionEl.textContent = current.question;
  optionsEl.innerHTML = "";
  feedbackEl.textContent = "";
  feedbackEl.style.color = "";
  progressEl.textContent = `Question ${currentQuestion + 1} of ${currentQuestions.length}`;

  shuffleArray(current.options).forEach((option) => {
    const button = document.createElement("button");
    button.className = "option-btn";
    button.textContent = option;
    button.addEventListener("click", () => checkAnswer(option));
    optionsEl.appendChild(button);
  });
}

function checkAnswer(selected) {
  const correct = currentQuestions[currentQuestion].answer;
  const buttons = document.querySelectorAll(".option-btn");

  buttons.forEach((btn) => {
    btn.disabled = true;
    btn.classList.remove("correct", "wrong");
    if (btn.textContent === correct) {
      btn.classList.add("correct");
    } else if (btn.textContent === selected) {
      btn.classList.add("wrong");
    }
  });

  if (selected === correct) {
    score += 1;
    feedbackEl.textContent = "Correct! Well done.";
    feedbackEl.style.color = "#0f9d58";
  } else {
    feedbackEl.textContent = `Not quite. The correct answer is: ${correct}`;
    feedbackEl.style.color = "#d62828";
  }
}

function finishTest() {
  questionEl.textContent = "Test completed";
  optionsEl.innerHTML = "";
  progressEl.textContent = `You completed the chapter test.`;
  feedbackEl.innerHTML = `<div class="result-card"><p>Your result</p><span class="result-score">${score} / ${currentQuestions.length}</span><p>1 mark for each correct answer.</p></div>`;
  nextBtn.disabled = true;
  retryBtn.classList.remove("hidden");
}

nextBtn.addEventListener("click", () => {
  if (currentQuestion < currentQuestions.length - 1) {
    currentQuestion += 1;
    renderQuestion();
  } else {
    finishTest();
  }
});

retryBtn.addEventListener("click", () => {
  subjectGrid.classList.remove("hidden");
  quizArea.classList.add("hidden");
  retryBtn.classList.add("hidden");
  nextBtn.disabled = false;
  nextBtn.textContent = "Next Question";
});

startButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const subject = button.getAttribute("data-subject");
    const chapter = button.getAttribute("data-chapter");
    subjectGrid.classList.add("hidden");
    quizArea.classList.remove("hidden");
    currentQuestions = shuffleArray(buildQuizQuestions(subject, chapter));
    currentQuestion = 0;
    score = 0;
    nextBtn.disabled = false;
    nextBtn.textContent = "Next Question";
    retryBtn.classList.add("hidden");
    renderQuestion();
  });
});
