const questions = [
  {
    question: "What is the main goal of Newlex Educational Hub?",
    options: ["To provide quality education", "To sell products", "To run only social media", "To avoid exams"],
    answer: "To provide quality education",
  },
  {
    question: "Which feature helps students revise lessons later?",
    options: ["Recorded lessons", "No classes", "Only homework", "No feedback"],
    answer: "Recorded lessons",
  },
  {
    question: "What makes a student more confident in exams?",
    options: ["Regular practice and feedback", "Skipping classes", "Ignoring notes", "Working alone"],
    answer: "Regular practice and feedback",
  },
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const feedbackEl = document.getElementById("feedback");
const nextBtn = document.getElementById("next-btn");

function renderQuestion() {
  const current = questions[currentQuestion];
  questionEl.textContent = current.question;
  optionsEl.innerHTML = "";
  feedbackEl.textContent = "";

  current.options.forEach((option) => {
    const button = document.createElement("button");
    button.className = "option-btn";
    button.textContent = option;
    button.addEventListener("click", () => checkAnswer(option));
    optionsEl.appendChild(button);
  });
}

function checkAnswer(selected) {
  const correct = questions[currentQuestion].answer;
  if (selected === correct) {
    score += 1;
    feedbackEl.textContent = "Correct! Well done.";
    feedbackEl.style.color = "#0f9d58";
  } else {
    feedbackEl.textContent = `Not quite. The correct answer is: ${correct}`;
    feedbackEl.style.color = "#d62828";
  }

  const buttons = document.querySelectorAll(".option-btn");
  buttons.forEach((btn) => {
    btn.disabled = true;
    if (btn.textContent === correct) {
      btn.style.background = "#dff7e8";
    }
  });
}

nextBtn.addEventListener("click", () => {
  if (currentQuestion < questions.length - 1) {
    currentQuestion += 1;
    renderQuestion();
  } else {
    questionEl.textContent = `Quiz completed! Your score is ${score} / ${questions.length}.`;
    optionsEl.innerHTML = "";
    feedbackEl.textContent = "Refresh the page to try again.";
    nextBtn.disabled = true;
  }
});

const contactForm = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(contactForm);
  const name = formData.get("name");
  formMessage.textContent = `Thank you, ${name || "student"}! We will contact you soon.`;
  formMessage.style.color = "#0f9d58";
  contactForm.reset();
});

renderQuestion();
