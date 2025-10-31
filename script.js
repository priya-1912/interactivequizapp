const questions = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "Home Tool Markup Language",
      "Hyperlinks and Text Markup Language",
      "Hyper Tool Multi Language"
    ],
    answer: 0
  },
  {
    question: "What does CSS stand for?",
    options: [
      "Creative Style Sheets",
      "Cascading Style Sheets",
      "Computer Style System",
      "Colorful Style Syntax"
    ],
    answer: 1
  },
  {
    question: "Inside which HTML element do we put JavaScript?",
    options: ["<javascript>", "<js>", "<scripting>", "<script>"],
    answer: 3
  }
];

let currentQuestion = 0;
let score = 0;
let timer;
let timeLeft = 15;
let username = "";

function startQuiz() {
  username = document.getElementById("username").value.trim();
  if (!username) {
    alert("Please enter your name!");
    return;
  }
  document.getElementById("start-screen").style.display = "none";
  document.getElementById("quiz-screen").style.display = "block";
  showQuestion();
  startTimer();
}

function showQuestion() {
  const q = questions[currentQuestion];
  document.getElementById("question").textContent = q.question;
  const optionsContainer = document.getElementById("options");
  optionsContainer.innerHTML = "";

  q.options.forEach((opt, i) => {
    const btn = document.createElement("div");
    btn.textContent = opt;
    btn.classList.add("option");
    btn.onclick = () => selectOption(i, btn);
    optionsContainer.appendChild(btn);
  });

  document.getElementById("next-btn").style.display = "none";
}

function selectOption(index, element) {
  const correct = questions[currentQuestion].answer;
  const options = document.querySelectorAll(".option");
  options.forEach(opt => (opt.style.pointerEvents = "none"));

  if (index === correct) {
    element.classList.add("correct");
    score++;
  } else {
    element.classList.add("wrong");
    options[correct].classList.add("correct");
  }

  document.getElementById("next-btn").style.display = "block";
  clearInterval(timer);
}

function nextQuestion() {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    timeLeft = 15;
    showQuestion();
    startTimer();
  } else {
    showResult();
  }
}

function startTimer() {
  const timeDisplay = document.getElementById("time");
  timer = setInterval(() => {
    timeDisplay.textContent = timeLeft;
    timeLeft--;
    if (timeLeft < 0) {
      clearInterval(timer);
      nextQuestion();
    }
  }, 1000);
}

function showResult() {
  document.getElementById("quiz-screen").style.display = "none";
  document.getElementById("result-screen").style.display = "block";
  document.getElementById("result-text").textContent =
    `${username}, your final score is ${score}/${questions.length}!`;
  saveScore(username, score);
}

function saveScore(name, score) {
  let leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || [];
  leaderboard.push({ name, score });
  leaderboard.sort((a, b) => b.score - a.score);
  localStorage.setItem("leaderboard", JSON.stringify(leaderboard));
}

function viewLeaderboard() {
  document.getElementById("result-screen").style.display = "none";
  document.getElementById("leaderboard-screen").style.display = "block";

  const leaderboardList = document.getElementById("leaderboard-list");
  leaderboardList.innerHTML = "";

  const leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || [];
  leaderboard.forEach((entry, i) => {
    const li = document.createElement("li");
    li.textContent = `${i + 1}. ${entry.name} - ${entry.score}`;
    leaderboardList.appendChild(li);
  });
}

function restartQuiz() {
  currentQuestion = 0;
  score = 0;
  timeLeft = 15;
  document.getElementById("leaderboard-screen").style.display = "none";
  document.getElementById("result-screen").style.display = "none";
  document.getElementById("start-screen").style.display = "block";
}
