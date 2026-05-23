import { lessons, navigation, tests } from "./app-data.js";
import {
  renderBrand,
  renderHomeView,
  renderLessonView,
  renderLessonsIndexView,
  renderSectionSidebar,
  renderMissingView,
  renderTestView,
  renderTestsIndexView,
  renderTopNavigation
} from "./ui/renderers.js";

const navigationRoot = document.querySelector("#top-navigation");
const sidebarRoot = document.querySelector("#section-sidebar");
const viewRoot = document.querySelector("#app-view");
const pageConfig = document.body.dataset;

const appData = { navigation, lessons, tests };

let testState = createEmptyTestState();

function bootstrap() {
  renderBrand(navigation);
  renderTopNavigation(navigationRoot, navigation, pageConfig.section || "home");
  renderCurrentPage();

  if (viewRoot) {
    viewRoot.addEventListener("submit", handleViewSubmit);
    viewRoot.addEventListener("click", handleViewClick);
  }
}

function renderCurrentPage() {
  const page = pageConfig.page || "home";
  const pageId = pageConfig.pageId || "";

  if (page === "home") {
    renderSectionSidebar(sidebarRoot, null, "", false);
    document.title = "English Workspace";
    renderHomeView(viewRoot, appData.navigation);
    return;
  }

  if (page === "lessons-index") {
    renderSectionSidebar(sidebarRoot, appData.lessons, "", true);
    document.title = "Lessons • English Workspace";
    renderLessonsIndexView(viewRoot, appData.lessons);
    return;
  }

  if (page === "lesson-detail") {
    const lesson = appData.lessons.lessons.find((item) => item.id === pageId);
    renderSectionSidebar(sidebarRoot, appData.lessons, pageId, true);

    if (!lesson) {
      renderMissingView(viewRoot, "Урок не найден", "Пока в приложении доступен только First lesson.");
      return;
    }

    document.title = `${lesson.title} • English Workspace`;
    renderLessonView(viewRoot, lesson);
    return;
  }

  if (page === "tests-index") {
    renderSectionSidebar(sidebarRoot, appData.tests, "", true);
    document.title = "Tests • English Workspace";
    renderTestsIndexView(viewRoot, appData.tests);
    return;
  }

  if (page === "test-detail") {
    const test = appData.tests.tests.find((item) => item.id === pageId);
    renderSectionSidebar(sidebarRoot, appData.tests, pageId, true);

    if (!test) {
      renderMissingView(viewRoot, "Тест не найден", "Пока в приложении доступен только первый тест по уроку 1.");
      return;
    }

    ensureTestState(test);
    document.title = `${test.title} • Tests • English Workspace`;
    renderTestView(viewRoot, test, testState);
    focusAnswerField();
    return;
  }

  renderSectionSidebar(sidebarRoot, null, "", false);
  renderMissingView(viewRoot, "Раздел не найден", "Используйте верхнее меню, чтобы перейти к доступным страницам.");
}

function createEmptyTestState() {
  return {
    testId: "",
    currentQuestionIndex: 0,
    inputValue: "",
    answers: []
  };
}

function ensureTestState(test) {
  if (testState.testId === test.id) {
    return;
  }

  testState = {
    testId: test.id,
    currentQuestionIndex: 0,
    inputValue: "",
    answers: test.questions.map(() => ({ status: "idle", value: "" }))
  };
}

function getCurrentTest() {
  if (pageConfig.page !== "test-detail") {
    return null;
  }

  return appData.tests.tests.find((item) => item.id === pageConfig.pageId) || null;
}

function handleViewSubmit(event) {
  if (pageConfig.page !== "test-detail") {
    return;
  }

  const form = event.target.closest('[data-role="quiz-form"]');

  if (!form) {
    return;
  }

  event.preventDefault();
  checkCurrentAnswer();
}

function handleViewClick(event) {
  if (pageConfig.page !== "test-detail") {
    return;
  }

  const button = event.target.closest("[data-action]");

  if (!button) {
    return;
  }

  if (button.dataset.action === "next-question") {
    moveToNextQuestion();
  }

  if (button.dataset.action === "reset-test") {
    resetCurrentTest();
  }
}

function checkCurrentAnswer() {
  const test = getCurrentTest();

  if (!test) {
    return;
  }

  const input = viewRoot.querySelector("#quiz-answer");
  const question = test.questions[testState.currentQuestionIndex];
  const rawValue = input?.value || "";
  const normalizedValue = normalizeAnswer(rawValue);
  const isCorrect = question.answers.some((answer) => normalizeAnswer(answer) === normalizedValue);

  testState.inputValue = rawValue;
  testState.answers[testState.currentQuestionIndex] = {
    status: isCorrect ? "correct" : "incorrect",
    value: rawValue
  };

  renderTestView(viewRoot, test, testState);
  focusAnswerField();
}

function moveToNextQuestion() {
  const test = getCurrentTest();

  if (!test) {
    return;
  }

  const nextIndex = Math.min(testState.currentQuestionIndex + 1, test.questions.length - 1);
  testState.currentQuestionIndex = nextIndex;
  testState.inputValue = testState.answers[nextIndex]?.value || "";
  renderTestView(viewRoot, test, testState);
  focusAnswerField();
}

function resetCurrentTest() {
  const test = getCurrentTest();

  if (!test) {
    return;
  }

  testState = {
    testId: test.id,
    currentQuestionIndex: 0,
    inputValue: "",
    answers: test.questions.map(() => ({ status: "idle", value: "" }))
  };

  renderTestView(viewRoot, test, testState);
  focusAnswerField();
}

function normalizeAnswer(value) {
  return String(value)
    .toLowerCase()
    .replaceAll("`", "'")
    .replaceAll("’", "'")
    .replaceAll("‘", "'")
    .replace(/[?.!,]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function focusAnswerField() {
  const input = viewRoot.querySelector("#quiz-answer");

  if (!input) {
    return;
  }

  input.focus();
  input.setSelectionRange(input.value.length, input.value.length);
}

bootstrap();
