// script.js
const quizData = [
  {
    question: "Which array method adds an element to the end of an array?",
    options: ["push()", "pop()", "shift()", "unshift()"],
    answer: 0
  },
  {
    question: "What does 'typeof null' return?",
    options: ["null", "undefined", "object", "string"],
    answer: 2
  },
  {
    question: "Which keyword declares a block-scoped variable?",
    options: ["var", "let", "const", "function"],
    answer: 1
  },
  {
    question: "What is the result of '2' + 2 in JavaScript?",
    options: ["4", "22", "NaN", "undefined"],
    answer: 1
  }
];

const quizContainer = document.getElementById('quiz-container');
const questionContainer = document.getElementById('question-container');
const optionsContainer = document.getElementById('options-container');
const nextButton = document.getElementById('next-button');
const scoreContainer = document.getElementById('score-container');
const scoreElement = document.getElementById('score');
const restartButton = document.getElementById('restart-button');

let currentQuestionIndex = 0;
let score = 0;

function loadQuestion() {
  const currentQuestion = quizData[currentQuestionIndex];
  questionContainer.textContent = currentQuestion.question;
  optionsContainer.innerHTML = ''; // Clear previous options
  nextButton.disabled = true; // Disable Next button until an answer is selected

  currentQuestion.options.forEach((option, index) => {
    const button = document.createElement('button');
    button.textContent = option;
    button.addEventListener('click', () => selectOption(index));
    optionsContainer.appendChild(button);
  });
}

function selectOption(selectedIndex) {
  const currentQuestion = quizData[currentQuestionIndex];
  const buttons = optionsContainer.getElementsByTagName('button');

  // Disable all buttons to prevent multiple selections
  for (let button of buttons) {
    button.disabled = true;
  }

  // Provide feedback
  if (selectedIndex === currentQuestion.answer) {
    buttons[selectedIndex].classList.add('correct');
    score++;
  } else {
    buttons[selectedIndex].classList.add('incorrect');
    buttons[currentQuestion.answer].classList.add('correct'); // Highlight correct answer
  }

  // Enable Next button
  nextButton.disabled = false;
}

function showNextQuestion() {
  currentQuestionIndex++;
  if (currentQuestionIndex < quizData.length) {
    loadQuestion();
  } else {
    showScore();
  }
}

function showScore() {
  quizContainer.classList.add('hidden');
  scoreContainer.classList.remove('hidden');
  scoreElement.textContent = `You scored ${score} out of ${quizData.length}`;
}

function restartQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  scoreContainer.classList.add('hidden');
  quizContainer.classList.remove('hidden');
  loadQuestion();
}

// Event listeners
nextButton.addEventListener('click', showNextQuestion);
restartButton.addEventListener('click', restartQuiz);

// Initialize quiz
loadQuestion();