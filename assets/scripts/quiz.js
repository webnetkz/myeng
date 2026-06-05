(function () {
  const defaultConfig = {
    questions: [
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
    ],
    idleFeedback: "Допускаются полные и сокращенные формы, например do not / don't.",
    correctFeedback: "Верно. Можно переходить к следующему вопросу.",
    incorrectFeedback: "Пока неверно. Проверь вспомогательный глагол, форму основного глагола и порядок слов."
  };

  const config = window.quizConfig || defaultConfig;
  const questions = Array.isArray(config.questions) ? config.questions : defaultConfig.questions;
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
  const completionState = {
    firstInputAt: null,
    finishedAt: null,
    modalShown: false
  };
  const modal = createSummaryModal();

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
      .replace(/\bu\b/g, "you")
      .replace(/\bdo't\b/g, "do not")
      .replace(/\bdon't\b/g, "do not")
      .replace(/\bdoes't\b/g, "does not")
      .replace(/\bdoesn't\b/g, "does not")
      .replace(/\bdid't\b/g, "did not")
      .replace(/\bdidn't\b/g, "did not")
      .replace(/\bwilln't\b/g, "will not")
      .replace(/\bwon't\b/g, "will not")
      .replace(/\bwo't\b/g, "will not")
      .replace(/\bwon`t\b/g, "will not")
      .replace(/[?.!,]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function formatDuration(milliseconds) {
    const totalMs = Math.max(0, Math.round(milliseconds));
    const minutes = Math.floor(totalMs / 60000);
    const seconds = Math.floor((totalMs % 60000) / 1000);
    const ms = totalMs % 1000;
    return String(minutes).padStart(2, "0") + ":" + String(seconds).padStart(2, "0") + "." + String(ms).padStart(3, "0");
  }

  function normalizeForDisplay(answer) {
    return String(answer).replaceAll("`", "'").replaceAll("’", "'").replaceAll("‘", "'");
  }

  function answeredCount() {
    return statuses.filter(function (status) {
      return status !== "idle";
    }).length;
  }

  function createSummaryModal() {
    const wrapper = document.createElement("div");
    wrapper.className = "quiz-modal";
    wrapper.innerHTML = [
      '<div class="quiz-modal-dialog" role="dialog" aria-modal="true" aria-labelledby="quiz-summary-title">',
      '  <div class="quiz-modal-header">',
      '    <h2 id="quiz-summary-title">Результат теста</h2>',
      '    <button class="quiz-modal-close" type="button" data-close-summary aria-label="Закрыть">×</button>',
      "  </div>",
      '  <div class="quiz-summary-grid">',
      '    <article class="quiz-summary-card"><strong>Верные ответы</strong><span id="quiz-summary-score"></span></article>',
      '    <article class="quiz-summary-card"><strong>Время прохождения</strong><span id="quiz-summary-time"></span></article>',
      "  </div>",
      '  <section class="quiz-hints" id="quiz-summary-hints"></section>',
      '  <div class="quiz-modal-actions">',
      '    <button class="quiz-primary-button" type="button" data-close-summary>Закрыть</button>',
      '    <button class="quiz-secondary-button" type="button" data-reset-summary>Пройти еще раз</button>',
      "  </div>",
      "</div>"
    ].join("");

    document.body.appendChild(wrapper);

    wrapper.addEventListener("click", function (event) {
      if (event.target === wrapper || event.target.closest("[data-close-summary]")) {
        closeSummaryModal();
      }

      if (event.target.closest("[data-reset-summary]")) {
        closeSummaryModal();
        resetQuiz();
      }
    });

    return wrapper;
  }

  function openSummaryModal() {
    const correctCount = statuses.filter(function (status) {
      return status === "correct";
    }).length;
    const duration = completionState.firstInputAt && completionState.finishedAt
      ? completionState.finishedAt - completionState.firstInputAt
      : 0;
    const hints = randomizedQuestions
      .map(function (question, index) {
        if (statuses[index] === "correct") {
          return "";
        }

        return [
          "<li>",
          "<strong>" + question.prompt + "</strong><br />",
          "Твой ответ: " + (answers[index] ? normalizeForDisplay(answers[index]) : "нет ответа") + "<br />",
          "Подсказка: " + question.answers.map(normalizeForDisplay).join(" / "),
          "</li>"
        ].join("");
      })
      .filter(Boolean)
      .join("");

    modal.querySelector("#quiz-summary-score").textContent = correctCount + " из " + randomizedQuestions.length;
    modal.querySelector("#quiz-summary-time").textContent = formatDuration(duration);

    const hintsRoot = modal.querySelector("#quiz-summary-hints");

    if (hints) {
      hintsRoot.innerHTML = '<h3>Подсказки</h3><ul class="quiz-hints-list">' + hints + "</ul>";
    } else {
      hintsRoot.innerHTML = '<h3>Подсказки</h3><p>Ошибок нет. Отличный результат.</p>';
    }

    modal.classList.add("is-open");
    completionState.modalShown = true;
  }

  function closeSummaryModal() {
    modal.classList.remove("is-open");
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
      feedbackNode.textContent = config.correctFeedback || defaultConfig.correctFeedback;
      return;
    }

    if (statuses[currentIndex] === "incorrect") {
      feedbackNode.className = "quiz-feedback error";
      feedbackNode.textContent = config.incorrectFeedback || defaultConfig.incorrectFeedback;
      return;
    }

    feedbackNode.className = "quiz-feedback";
    feedbackNode.textContent = config.idleFeedback || defaultConfig.idleFeedback;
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

    if (answeredCount() === randomizedQuestions.length && !completionState.modalShown) {
      completionState.finishedAt = performance.now();
    }

    if (isCorrect && currentIndex < randomizedQuestions.length - 1) {
      currentIndex += 1;
    }

    renderIndicators();
    renderQuestion();

    if (answeredCount() === randomizedQuestions.length && !completionState.modalShown) {
      openSummaryModal();
    }
  }

  function nextQuestion() {
    currentIndex = Math.min(currentIndex + 1, randomizedQuestions.length - 1);
    renderQuestion();
  }

  function resetQuiz() {
    closeSummaryModal();
    currentIndex = 0;
    randomizedQuestions = shuffleQuestions(questions);
    statuses = randomizedQuestions.map(function () {
      return "idle";
    });
    answers = randomizedQuestions.map(function () {
      return "";
    });
    completionState.firstInputAt = null;
    completionState.finishedAt = null;
    completionState.modalShown = false;

    renderIndicators();
    renderQuestion();
  }

  answerInput.addEventListener("input", function () {
    if (completionState.firstInputAt === null && answerInput.value.length > 0) {
      completionState.firstInputAt = performance.now();
    }
  });

  form.addEventListener("submit", checkAnswer);
  nextButton.addEventListener("click", nextQuestion);
  resetButton.addEventListener("click", resetQuiz);

  renderIndicators();
  renderQuestion();
})();
