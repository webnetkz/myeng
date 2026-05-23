function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function resolveHref(href) {
  const rootPrefix = document.body.dataset.root || "./";
  return `${rootPrefix}${href}`;
}

function renderList(items) {
  return items.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
}

function renderFeatureCards(items) {
  return items
    .filter((item) => item.id !== "home")
    .map(
      (item) => `
        <a class="feature-card" href="${escapeHtml(resolveHref(item.href))}">
          <span class="feature-card-label">${escapeHtml(item.label)}</span>
          <strong>${escapeHtml(item.description)}</strong>
        </a>
      `
    )
    .join("");
}

function getSidebarItems(sectionData) {
  if (sectionData.lessons) {
    return sectionData.lessons;
  }

  if (sectionData.tests) {
    return sectionData.tests;
  }

  return [];
}

export function renderTopNavigation(root, navigation, activeSection) {
  root.innerHTML = navigation.items
    .map((item) => {
      const activeClass = item.id === activeSection ? "is-active" : "";

      return `
        <a class="nav-link ${activeClass}" href="${escapeHtml(resolveHref(item.href))}" title="${escapeHtml(item.description)}">
          ${escapeHtml(item.label)}
        </a>
      `;
    })
    .join("");
}

export function renderBrand(navigation) {
  const brandName = document.querySelector("#brand-name");
  const brandCaption = document.querySelector("#brand-caption");

  if (brandName) {
    brandName.textContent = navigation.brand.name;
  }

  if (brandCaption) {
    brandCaption.textContent = navigation.brand.caption;
  }
}

export function renderSectionSidebar(root, sectionData, activeItemId, visible) {
  if (!visible || !sectionData) {
    root.classList.add("is-hidden");
    root.innerHTML = "";
    return;
  }

  const items = getSidebarItems(sectionData)
    .map((item) => {
      const activeClass = item.id === activeItemId ? "is-active" : "";

      return `
        <a class="sidebar-link ${activeClass}" href="${escapeHtml(resolveHref(item.href))}">
          <span>${escapeHtml(item.title)}</span>
          <span class="sidebar-order">${String(item.order).padStart(2, "0")}</span>
        </a>
      `;
    })
    .join("");

  root.classList.remove("is-hidden");
  root.innerHTML = `
    <p class="sidebar-group-title">${escapeHtml(sectionData.sidebarTitle)}</p>
    <div class="sidebar-list">${items}</div>
  `;
}

export function renderHomeView(root, navigation) {
  const cards = renderFeatureCards(navigation.items);

  root.innerHTML = `
    <div class="view-container">
      <section class="page-hero">
        <span class="hero-kicker">English workspace</span>
        <h1 class="page-title">Изучение английского в понятной структуре</h1>
        <p class="page-subtitle">
          Это стартовая страница приложения. Каждая сущность теперь вынесена в отдельный HTML-файл: главная, список уроков, сам урок, список тестов и страницы тестов.
        </p>
        <div class="hero-meta">
          <span class="chip">HTML / CSS / JS / JSON</span>
          <span class="chip">Separate pages</span>
          <span class="chip">Sans-serif UI</span>
        </div>
      </section>

      <section class="content-stack">
        <div class="feature-grid">${cards}</div>

        <div class="grid-2">
          <article class="panel">
            <h2>Lessons</h2>
            <p>Отдельные страницы уроков с левым меню, теорией, таблицами, местоимениями, глаголами и источниками.</p>
          </article>

          <article class="panel">
            <h2>Tests</h2>
            <p>Отдельные страницы тестов с пошаговой проверкой ответов, индикаторами и поддержкой разных форм отрицания.</p>
          </article>
        </div>
      </section>
    </div>
  `;
}

export function renderLessonsIndexView(root, lessonsData) {
  const cards = lessonsData.lessons
    .map(
      (lesson) => `
        <a class="feature-card" href="${escapeHtml(resolveHref(lesson.href))}">
          <span class="feature-card-label">Lesson ${String(lesson.order).padStart(2, "0")}</span>
          <strong>${escapeHtml(lesson.title)}</strong>
          <p>${escapeHtml(lesson.overview)}</p>
        </a>
      `
    )
    .join("");

  root.innerHTML = `
    <div class="view-container">
      <section class="page-hero">
        <span class="hero-kicker">Lessons workspace</span>
        <h1 class="page-title">Lessons</h1>
        <p class="page-subtitle">
          Здесь собраны отдельные страницы уроков. Слева доступен быстрый переход по урокам, а в основной области можно открывать нужный материал.
        </p>
      </section>

      <section class="content-stack">
        <div class="feature-grid">${cards}</div>
      </section>
    </div>
  `;
}

export function renderTestsIndexView(root, testsData) {
  const cards = testsData.tests
    .map(
      (test) => `
        <a class="feature-card" href="${escapeHtml(resolveHref(test.href))}">
          <span class="feature-card-label">Test ${String(test.order).padStart(2, "0")}</span>
          <strong>${escapeHtml(test.title)}</strong>
          <p>${escapeHtml(test.description)}</p>
        </a>
      `
    )
    .join("");

  root.innerHTML = `
    <div class="view-container">
      <section class="page-hero">
        <span class="hero-kicker">Tests workspace</span>
        <h1 class="page-title">Tests</h1>
        <p class="page-subtitle">
          Здесь находятся отдельные страницы тестов. Каждый тест можно открыть как самостоятельную страницу с собственным URL и левым меню.
        </p>
      </section>

      <section class="content-stack">
        <div class="feature-grid">${cards}</div>
      </section>
    </div>
  `;
}

export function renderLessonView(root, lesson) {
  const statsMarkup = lesson.stats
    .map(
      (stat) => `
        <article class="metric-card">
          <strong>${escapeHtml(stat.value)}</strong>
          <span>${escapeHtml(stat.label)}</span>
        </article>
      `
    )
    .join("");

  const tableHead = lesson.table.columns
    .map((column) => `<th scope="col">${escapeHtml(column)}</th>`)
    .join("");

  const tableRows = lesson.table.rows
    .map(
      (row) => `
        <tr>
          ${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}
        </tr>
      `
    )
    .join("");

  const pronounCards = lesson.pronouns
    .map(
      (pronoun) => `
        <article class="pronoun-card">
          <strong>${escapeHtml(pronoun.en)}</strong>
          <span>${escapeHtml(pronoun.ru)}</span>
          <small>${escapeHtml(pronoun.note)}</small>
        </article>
      `
    )
    .join("");

  const verbRows = lesson.verbs
    .map(
      (verb) => `
        <tr>
          <td><span class="inline-code">${escapeHtml(verb.base)}</span></td>
          <td><span class="inline-code">${escapeHtml(verb.past)}</span></td>
          <td>${escapeHtml(verb.translation)}</td>
          <td><span class="pill ${escapeHtml(verb.type)}">${escapeHtml(verb.type)}</span></td>
        </tr>
      `
    )
    .join("");

  const sources = lesson.sources
    .map(
      (source) => `
        <a class="source-link" href="${escapeHtml(source.url)}" target="_blank" rel="noreferrer">
          <strong>${escapeHtml(source.label)}</strong>
          <span>${escapeHtml(source.url)}</span>
        </a>
      `
    )
    .join("");

  root.innerHTML = `
    <div class="view-container">
      <section class="page-hero">
        <span class="hero-kicker">Lesson workspace</span>
        <h1 class="page-title">${escapeHtml(lesson.title)}</h1>
        <p class="page-subtitle">${escapeHtml(lesson.overview)}</p>
        <div class="hero-meta">
          <span class="chip">${escapeHtml(lesson.origin)}</span>
        </div>
      </section>

      <section class="content-stack">
        <div class="grid-3">${statsMarkup}</div>

        <article class="panel">
          <h2>Идея урока</h2>
          <ul class="card-list">${renderList(lesson.method)}</ul>
        </article>

        <article class="panel">
          <h2>Базовая таблица</h2>
          <p>${escapeHtml(lesson.table.caption)}</p>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>${tableHead}</tr>
              </thead>
              <tbody>${tableRows}</tbody>
            </table>
          </div>
        </article>

        <div class="grid-2">
          <article class="panel">
            <h2>Местоимения</h2>
            <p>Это базовые формы, на которых строится вся схема глагола в первом уроке.</p>
            <div class="pronoun-grid">${pronounCards}</div>
          </article>

          <article class="panel">
            <h2>Ключевые правила</h2>
            <ul class="card-list">${renderList(lesson.rules)}</ul>
          </article>
        </div>

        <article class="panel">
          <h2>Глаголы из тренировки</h2>
          <p>Ниже удобный набор глаголов, которые можно прогонять по таблице каждый день.</p>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th scope="col">Base</th>
                  <th scope="col">Past</th>
                  <th scope="col">Перевод</th>
                  <th scope="col">Тип</th>
                </tr>
              </thead>
              <tbody>${verbRows}</tbody>
            </table>
          </div>
        </article>

        <div class="grid-2">
          <article class="panel">
            <h2>Готовые шаблоны</h2>
            <ul class="card-list">${renderList(lesson.patterns)}</ul>
          </article>

          <article class="panel">
            <h2>Как тренироваться</h2>
            <ul class="card-list">${renderList(lesson.practice)}</ul>
          </article>
        </div>

        <article class="panel">
          <h2>Источники</h2>
          <p>Контент на странице структурирован и пересказан по материалам урока для удобного изучения внутри приложения.</p>
          <div class="link-grid">${sources}</div>
        </article>
      </section>
    </div>
  `;
}

export function renderTestView(root, test, state) {
  const indicators = test.questions
    .map((question, index) => {
      const status = state.answers[index]?.status || "idle";

      return `
        <span class="quiz-indicator ${status}" title="Вопрос ${question.id}">
          ${String(question.id).padStart(2, "0")}
        </span>
      `;
    })
    .join("");

  const activeQuestion = test.questions[state.currentQuestionIndex];
  const activeStatus = state.answers[state.currentQuestionIndex]?.status || "idle";
  const feedbackClass = activeStatus === "correct" ? "success" : activeStatus === "incorrect" ? "error" : "";
  const feedbackText =
    activeStatus === "correct"
      ? "Верно. Можно переходить к следующему вопросу."
      : activeStatus === "incorrect"
        ? "Пока неверно. Проверь вспомогательный глагол, форму основного глагола и порядок слов."
        : "Допускаются полные и сокращенные формы, например do not / don't.";

  const summary = state.answers.reduce(
    (accumulator, item) => {
      if (item.status === "correct") {
        accumulator.correct += 1;
      }

      if (item.status === "incorrect") {
        accumulator.incorrect += 1;
      }

      return accumulator;
    },
    { correct: 0, incorrect: 0 }
  );

  const rules = test.rules.map((rule) => `<li>${escapeHtml(rule)}</li>`).join("");

  root.innerHTML = `
    <div class="view-container">
      <section class="page-hero">
        <span class="hero-kicker">Tests workspace</span>
        <h1 class="page-title">${escapeHtml(test.title)}</h1>
        <p class="page-subtitle">${escapeHtml(test.description)}</p>
        <div class="hero-meta">
          <span class="chip">${escapeHtml(test.subtitle)}</span>
          <span class="chip">Вопрос ${state.currentQuestionIndex + 1} из ${test.questions.length}</span>
          <span class="chip">Верно: ${summary.correct}</span>
        </div>
      </section>

      <section class="content-stack">
        <div class="grid-2">
          <article class="panel">
            <h2>Правила проверки</h2>
            <ul class="card-list">${rules}</ul>
          </article>

          <article class="panel">
            <h2>Индикаторы</h2>
            <div class="quiz-indicators">${indicators}</div>
            <p class="quiz-note">Зеленый означает правильный ответ, красный означает ошибку. Серый цвет показывает вопросы без проверки.</p>
          </article>
        </div>

        <article class="panel quiz-panel">
          <div class="quiz-header">
            <div>
              <span class="quiz-step">Question ${activeQuestion.id}</span>
              <h2>${escapeHtml(activeQuestion.prompt)}</h2>
            </div>
            <button class="quiz-secondary-button" type="button" data-action="reset-test">Сбросить тест</button>
          </div>

          <form class="quiz-form" data-role="quiz-form" novalidate>
            <label class="quiz-label" for="quiz-answer">Введите ответ на английском</label>
            <input
              id="quiz-answer"
              class="quiz-input"
              type="text"
              name="answer"
              autocomplete="off"
              placeholder="Например: She doesn't love"
              value="${escapeHtml(state.inputValue)}"
            />
            <div class="quiz-actions">
              <button class="quiz-primary-button" type="submit">Проверить</button>
              <button class="quiz-secondary-button" type="button" data-action="next-question">Следующий вопрос</button>
            </div>
          </form>

          <div class="quiz-feedback ${feedbackClass}">
            ${escapeHtml(feedbackText)}
          </div>
        </article>
      </section>
    </div>
  `;
}

export function renderMissingView(root, title, message) {
  root.innerHTML = `
    <div class="view-container">
      <section class="empty-state">
        <h2>${escapeHtml(title)}</h2>
        <p>${escapeHtml(message)}</p>
      </section>
    </div>
  `;
}
