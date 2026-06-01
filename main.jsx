var questions = [
    { text: "Столица Франции?", options: ["Берлин", "Мадрид", "Париж", "Лондон"], correct: "Париж" },
    { text: "2 + 2 * 2 = ?", options: ["6", "8", "4", "10"], correct: "6" },
    { text: "HTML – это?", options: ["Язык программирования", "Язык разметки", "База данных", "Фреймворк"], correct: "Язык разметки" },
    { text: "Кто написал 'Евгений Онегин'?", options: ["Лермонтов", "Пушкин", "Толстой", "Гоголь"], correct: "Пушкин" },
    { text: "Сколько дней в неделе?", options: ["5", "6", "7", "8"], correct: "7" },
    { text: "Самый большой океан?", options: ["Атлантический", "Индийский", "Тихий", "Северный Ледовитый"], correct: "Тихий" },
    { text: "Какой газ мы вдыхаем?", options: ["Углекислый", "Азот", "Кислород", "Водород"], correct: "Кислород" },
    { text: "Цвет травы?", options: ["Красный", "Синий", "Зеленый", "Желтый"], correct: "Зеленый" },
    { text: "Сколько континентов?", options: ["5", "6", "7", "8"], correct: "6" },
    { text: "Столица России?", options: ["СПб", "Москва", "Казань", "Новосибирск"], correct: "Москва" }
];

var total = questions.length;
var current = 0;
var score = 0;
var answered = false;

var quizBlock = document.getElementById("quizBlock");
var resultBlock = document.getElementById("resultBlock");
var questionNumSpan = document.getElementById("questionNum");
var scoreSpan = document.getElementById("scoreValue");
var progressFill = document.getElementById("progressFill");
var questionTextP = document.getElementById("questionText");
var answersDiv = document.getElementById("answersDiv");
var nextBtn = document.getElementById("nextBtn");
var resultsBtn = document.getElementById("resultsBtn");
var finalScoreP = document.getElementById("finalScore");
var bestScoreP = document.getElementById("bestScore");
var restartBtn = document.getElementById("restartBtn");

var best = localStorage.getItem("quizBest");
if (best === null) { best = 0; }
else { best = Number(best); }
bestScoreP.innerText = "Лучший результат: " + best;

function showQuestion() {
    questionNumSpan.innerText = "Вопрос " + (current + 1) + " из " + total;

    var percent = ((current + 1) / total) * 100;
    progressFill.style.width = percent + "%";

    scoreSpan.innerText = score;

    var q = questions[current];
    questionTextP.innerText = q.text;

    answersDiv.innerHTML = "";

    for (var i = 0; i < q.options.length; i++) {
        var btn = document.createElement("button");
        btn.innerText = q.options[i];
        btn.className = "answer";

        btn.onclick = function () {
            checkAnswer(this.innerText);
        };

        answersDiv.appendChild(btn);
    }

    answered = false;
    nextBtn.disabled = true;
}

function checkAnswer(selected) {
    if (answered === true) { return; }

    var q = questions[current];
    var isCorrect = (selected === q.correct);
    if (isCorrect === true) {
        score = score + 1;
        scoreSpan.innerText = score;
    }
    var allBtns = answersDiv.querySelectorAll("button");

    for (var i = 0; i < allBtns.length; i++) {
        var btn = allBtns[i];

        if (btn.innerText === q.correct) {
            btn.classList.add("correct");
        }

        if (btn.innerText === selected && isCorrect === false) {
            btn.classList.add("wrong");
        }

        btn.disabled = true;
    }

    answered = true;

    if ((current + 1) === total) {
        showResults();
    } else {
        nextBtn.disabled = false;
    }
}

function nextQuestion() {
    if (answered === false) { return; }
    current = current + 1;
    showQuestion();
}

function showResults() {
    if (score > best) {
        best = score;
        localStorage.setItem("quizBest", best);
    }

    finalScoreP.innerText = "Правильных: " + score + " из " + total;
    bestScoreP.innerText = "Лучший результат: " + best;

    quizBlock.style.display = "none";
    resultBlock.style.display = "block";
}

function restart() {
    current = 0;
    score = 0;
    answered = false;
    quizBlock.style.display = "block";
    resultBlock.style.display = "none";
    showQuestion();
}

nextBtn.onclick = nextQuestion;
resultsBtn.onclick = showResults;
restartBtn.onclick = restart;


showQuestion();