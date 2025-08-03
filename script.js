// Sample quiz data
const quizData = [
  {
    question: "What is the capital of India?",
    options: ["Mumbai", "Delhi", "Nagpur", "Pune"],
    answer: "Delhi"
  },
  {
    question: "Which fruit is yellow?",
    options: ["Apple", "Banana", "Grapes", "Orange"],
    answer: "Banana"
  },
  {
    question: "Which is a programming language?",
    options: ["Python", "Elephant", "Carrot", "Pillow"],
    answer: "Python"
  }
];

let currentQuestion = 0;
let score = 0;

// Load a question
function loadQuestion() {
  const quizContainer = document.querySelector('.quiz-container');
  const q = quizData[currentQuestion];

  quizContainer.innerHTML = `
    <h2>${q.question}</h2>
    <form id="quiz-options">
      ${q.options.map(option => `
        <label>
          <input type="radio" name="answer" value="${option}"> ${option}
        </label><br>
      `).join('')}
      <br>
      <button type="button" onclick="nextQuestion()">Next</button>
    </form>
  `;
}

// When user clicks Next
function nextQuestion() {
  const selected = document.querySelector('input[name="answer"]:checked');
  if (!selected) {
    alert("Please select an answer!");
    return;
  }

  const answer = selected.value;
  if (answer === quizData[currentQuestion].answer) {
    score++;
  }

  currentQuestion++;
  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

// Final result screen
function showResult() {
  const quizContainer = document.querySelector('.quiz-container');

  // Choose emoji based on score
  const emoji = score === quizData.length ? "🎉" : "👍";

  quizContainer.innerHTML = `
    <div class="result-card">
      <h2>${emoji} Quiz Completed!</h2>
      <p class="score-text">Your score: ${score} / ${quizData.length}</p>
      <button onclick="restartQuiz()" class="btn">🔁 Try Again</button>
      <a href="index.html" class="btn">🏠 Go Back</a>
    </div>
  `;
}
function restartQuiz() {
  currentQuestion = 0;
  score = 0;
  loadQuestion();
}

// Start the quiz
window.onload = loadQuestion;
quizContainer.innerHTML = `
  <div class="question-card">
    <img src="assets/icons/banana.svg" alt="icon" class="icon">
    <p>Question ${currentQuestion + 1} of ${quizData.length}</p>
    <h2>${q.question}</h2>
    <form id="quiz-options">
      ${q.options.map(option => `
        <label>
          <input type="radio" name="answer" value="${option}"> ${option}
        </label><br>
      `).join('')}
      <br>
      <button type="button" onclick="nextQuestion()">Next</button>
    </form>
  </div
  `;


