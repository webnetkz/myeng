(function () {
  const questions = [
    { prompt: "Я люблю.", answers: ["i love"] },
    { prompt: "Он любит?", answers: ["does he love"] },
    { prompt: "Она не любит.", answers: ["she does not love", "she doesn't love"] },
    { prompt: "Мы жили.", answers: ["we lived"] },
    { prompt: "Они не работали.", answers: ["they did not work", "they didn't work"] },
    { prompt: "Ты увидел это?", answers: ["did you see it"] },
    { prompt: "Она откроет дверь.", answers: ["she will open the door"] },
    { prompt: "Мы не придем завтра.", answers: ["we will not come tomorrow", "we won't come tomorrow"] },
    { prompt: "Он знает?", answers: ["does he know"] },
    { prompt: "Я не думаю.", answers: ["i do not think", "i don't think"] }
  ];

  let randomizedQuestions = shuffleQuestions(questions);

  const form = document.getElementById("quiz-form");

  if (!form) {
    return;
  }

  const answerInput = document.getElementById("quiz-answer");
  const promptNode = document.getElementById("quiz-prompt");
  const stepNode = document.getElementById("quiz-step");
  const progressChip = document.getElementById("quiz-progress-chip");
  const scoreChip = document.getElementById("quiz-score-chip");
  const feedbackNode = document.getElementById("quiz-feedback");
  const indicatorsRoot = document.getElementById("quiz-indicators");
  const nextButton = document.getElementById("quiz-next");
  const resetButton = document.getElementById("quiz-reset");

  let currentIndex = 0;
  let statuses = randomizedQuestions.map(function () {
    return "idle";
  });
  let answers = randomizedQuestions.map(function () {
    return "";
  });

  function shuffleQuestions(items) {
    const copy = items.slice();

    for (let index = copy.length - 1; index > 0; index -= 1) {
      const randomIndex = Math.floor(Math.random() * (index + 1));
      const temporary = copy[index];
      copy[index] = copy[randomIndex];
      copy[randomIndex] = temporary;
    }

    return copy;
  }

  function normalize(value) {
    return String(value)
      .toLowerCase()
      .replaceAll("`", "'")
      .replaceAll("’", "'")
      .replaceAll("‘", "'")
      .replace(/\bdo't\b/g, "do not")
      .replace(/\bdon't\b/g, "do not")
      .replace(/\bdoes't\b/g, "does not")
      .replace(/\bdoesn't\b/g, "does not")
      .replace(/\bdid't\b/g, "did not")
      .replace(/\bdidn't\b/g, "did not")
      .replace(/\bwon't\b/g, "will not")
      .replace(/\bwo't\b/g, "will not")
      .replace(/[?.!,]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function renderIndicators() {
    indicatorsRoot.innerHTML = statuses
      .map(function (status, index) {
        return '<span class="quiz-indicator ' + status + '">' + String(index + 1).padStart(2, "0") + "</span>";
      })
      .join("");
  }

  function renderQuestion() {
    const currentQuestion = randomizedQuestions[currentIndex];
    const correctCount = statuses.filter(function (status) {
      return status === "correct";
    }).length;

    promptNode.textContent = currentQuestion.prompt;
    stepNode.textContent = "Question " + (currentIndex + 1);
    progressChip.textContent = "Вопрос " + (currentIndex + 1) + " из " + randomizedQuestions.length;
    scoreChip.textContent = "Верно: " + correctCount;
    answerInput.value = answers[currentIndex] || "";
    answerInput.focus();
    answerInput.setSelectionRange(answerInput.value.length, answerInput.value.length);

    if (statuses[currentIndex] === "correct") {
      feedbackNode.className = "quiz-feedback success";
      feedbackNode.textContent = "Верно. Можно переходить к следующему вопросу.";
      return;
    }

    if (statuses[currentIndex] === "incorrect") {
      feedbackNode.className = "quiz-feedback error";
      feedbackNode.textContent = "Пока неверно. Проверь вспомогательный глагол, форму основного глагола и порядок слов.";
      return;
    }

    feedbackNode.className = "quiz-feedback";
    feedbackNode.textContent = "Допускаются полные и сокращенные формы, например do not / don't.";
  }

  function checkAnswer(event) {
    event.preventDefault();

    const userAnswer = answerInput.value;
    const normalizedUserAnswer = normalize(userAnswer);
    const isCorrect = randomizedQuestions[currentIndex].answers.some(function (answer) {
      return normalize(answer) === normalizedUserAnswer;
    });

    answers[currentIndex] = userAnswer;
    statuses[currentIndex] = isCorrect ? "correct" : "incorrect";

    if (isCorrect && currentIndex < randomizedQuestions.length - 1) {
      currentIndex += 1;
    }

    renderIndicators();
    renderQuestion();
  }

  function nextQuestion() {
    currentIndex = Math.min(currentIndex + 1, randomizedQuestions.length - 1);
    renderQuestion();
  }

  function resetQuiz() {
    currentIndex = 0;
    randomizedQuestions = shuffleQuestions(questions);
    statuses = randomizedQuestions.map(function () {
      return "idle";
    });
    answers = randomizedQuestions.map(function () {
      return "";
    });

    renderIndicators();
    renderQuestion();
  }

  form.addEventListener("submit", checkAnswer);
  nextButton.addEventListener("click", nextQuestion);
  resetButton.addEventListener("click", resetQuiz);

  renderIndicators();
  renderQuestion();
})();
