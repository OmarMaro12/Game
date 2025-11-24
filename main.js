const questions = [
  { image: "apple.jpg", correct: "Apple", options: ["Apple", "Banana", "Car", "Cat"] },
  { image: "banana.jpg", correct: "Banana", options: ["Orange", "Banana", "Dog", "Chair"] },
  { image: "car.jpg", correct: "Car", options: ["Bike", "Bus", "Car", "Plane"] },
  { image: "cat.jpg", correct: "Cat", options: ["Dog", "Cat", "Cow", "Fish"] },
  { image: "dog.jpg", correct: "Dog", options: ["Cat", "Tiger", "Dog", "Lion"] },
];

let current = 0;
let score = 0;
let timer;
let timeLeft = 10;

const img = document.getElementById("question-image");
const optionsDiv = document.getElementById("options");
const timerDiv = document.getElementById("timer");
const scoreDiv = document.getElementById("score");

function startTimer() {
  timeLeft = 10;
  timerDiv.textContent = `Time: ${timeLeft}s`;
  timer = setInterval(() => {
    timeLeft--;
    timerDiv.textContent = `Time: ${timeLeft}s`;
    if (timeLeft <= 0) {
      clearInterval(timer);
      nextQuestion();
    }
  }, 1000);
}

function loadQuestion() {
  if (current >= questions.length) {
    img.style.display = "none";
    optionsDiv.innerHTML = `<h2>🎉 Finished! Your score: ${score}/${questions.length}</h2>`;
    timerDiv.textContent = "";
    return;
  }

  const q = questions[current];
  img.src = q.image;
  optionsDiv.innerHTML = "";
  q.options.forEach(opt => {
    const btn = document.createElement("button");
    btn.textContent = opt;
    btn.onclick = () => checkAnswer(opt);
    optionsDiv.appendChild(btn);
  });
  clearInterval(timer);
  startTimer();
}

function checkAnswer(answer) {
  clearInterval(timer);
  if (answer === questions[current].correct) {
    score++;
    scoreDiv.textContent = `Score: ${score}`;
  }
  nextQuestion();
}

function nextQuestion() {
  current++;
  loadQuestion();
}

loadQuestion();
