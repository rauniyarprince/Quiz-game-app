const questions = [
  {
    question: "What is the capital of India?",
    options: ["Delhi", "Mumbai", "Kolkata", "Chennai"],
    answer: "Delhi"
  },
  {{
    question: "2 + 2 equals?",
    options: ["3", "4", "5", "6"],
    answer: "4"
  },
   {
    question: "What color do you get when you mix red and blue?",
    options: ["Green", "Purple", "Orange", "Brown"],
    answer: "Purple"
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Saturn", "Jupiter"],
    answer: "Mars"
  },
  {
    question: "Which is a programming language?",
    options: ["HTML", "Python", "CSS", "Photoshop"],
    answer: "Python"
  }
];

let index = 0;
let score = 0;

function loadQuestion() {
  const q = questions[index];
  document.getElementById("question").innerText = q.question;

  const optionsHtml = q.options.map(option => `
    <li onclick="selectOption(this)">${option}</li>
  `).join("");

  document.getElementById("options").innerHTML = optionsHtml;
}

function selectOption(li) {
  const selected = li.innerText;
  const correct = questions[index].answer;
  if (selected === correct) {
    score++;
    li.style.background = "#8bc34a";
  } else {
    li.style.background = "#e57373";
  }

  const options = document.querySelectorAll("li");
  options.forEach(opt => opt.onclick = null);
}

function nextQuestion() {
  if (index < questions.length - 1) {
    index++;
    loadQuestion();
  } else {
    document.getElementById("result").innerHTML = `You scored ${score} / ${questions.length}`;
    document.getElementById("options").innerHTML = "";
    document.getElementById("question").innerText = "Quiz Finished!";
  }
}

window.onload = loadQuestion;
