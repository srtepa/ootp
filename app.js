window.EXAM_DATA = window.EXAM_DATA || [];

const QUESTION_TITLES = {
  1: "Особенности CASE-технологии. История развития CASE-средств.",
  2: "Критерии развития CASE-средств.",
  3: "Понятие проекта. Масштаб проекта. Общие принципы управления проектом.",
  4: "Три составляющие программного проекта: система обозначений, процесс и инструмент. Их роль и значение для проекта.",
  5: "Типы и особенности современных программных проектов.",
  6: "Взаимосвязь между методологией, размером задачи и командой разработчиков.",
  7: "Целесообразность использования различных методологий для разных типов программных проектов.",
  8: "Унифицированный процесс разработки программных средств.",
  9: "История появления, особенности и назначение унифицированного языка моделирования UML.",
  10: "Требования к программному обеспечению. Первичные и детальные требования. Функциональные и нефункциональные требования.",
  11: "Назначение, особенности и построение диаграммы Use Case.",
  12: "Назначение, особенности и построение диаграммы Deployment.",
  13: "Назначение, особенности и построение диаграммы Statechart.",
  14: "Назначение, особенности и построение диаграммы Activity.",
  15: "Назначение, особенности и построение диаграммы Sequence.",
  16: "Назначение, особенности и построение диаграммы Collaboration.",
  17: "Назначение, особенности и построение диаграммы Component.",
  18: "Назначение, особенности и построение диаграммы Class, виды и особенности связей между классами на диаграммах.",
  19: "Роль шаблонов в создании программных средств. Архитектурные шаблоны: назначение, 2–3 типа шаблонов.",
  20: "Как архитектурные шаблоны соотносятся с унифицированным процессом разработки ПС?",
  21: "Назначение шаблонов проектирования. Три основные группы паттернов проектирования. Связь с нотацией UML.",
  22: "Четыре основные элемента шаблона проектирования. Возможности, предоставляемые этими шаблонами.",
  23: "Шаблон «Фасад», его обозначение в нотации языка UML, предоставляемые преимущества.",
  24: "Шаблон «Наблюдатель», его обозначение в нотации языка UML, предоставляемые преимущества.",
  25: "Шаги паттерн-ориентированного проектирования программного средства.",
  26: "Декомпозиция программной системы на модули. Понятие модуля. Принцип модульности на диаграммах UML.",
  27: "Понятия «связность» и «сцепление» программных модулей.",
  28: "Виды связности модулей в объектно-ориентированном подходе.",
  29: "Виды сцепления модулей в объектно-ориентированном подходе.",
  30: "Создание модели предметной области программной системы с помощью диаграммы классов.",
  31: "Создание модели анализа с помощью диаграммы классов. Различные стереотипы для классов и их назначение.",
  32: "Декомпозиция системы. Правила выделения подсистем.",
  33: "Функциональные возможности Rational Rose: Component Assignment Tool, Model Assistant, обновление кода и модели.",
  34: "Особенности генерации исходного кода в среде Rational XDE. Способы синхронизации модели.",
  35: "Назначение, возможности, особенности использования модуля Web Modeler в Rational Rose.",
  36: "Возможности и особенности построения Web-модели в среде Rational XDE.",
  37: "Понятие проектных рисков. Действия по управлению рисками.",
  38: "Статический и динамический аспекты Rational Unified Process (RUP).",
  39: "Принципы и стадии разработки ПС в технологии Rational Unified Process.",
  40: "Содержание и результаты первой и второй стадий в технологии Rational Unified Process.",
  41: "Содержание и результаты третьей и четвертой стадий в технологии Rational Unified Process.",
  42: "Этапы создания программных средств в технологии Oracle.",
  43: "Процессы создания программных средств в технологии Oracle.",
  44: "Сравнительный анализ технологий создания ПС Rational Unified Process, Oracle.",
  45: "Понятия CASE-средство, CASE-система, CASE-технология, CASE-индустрия и различия между ними.",
  46: "Определение информационной системы. Бизнес-модель и информационная модель информационной системы.",
  47: "Примеры построения общей диаграммы деятельности и модели бизнес-прецедентов информационной системы.",
  48: "Понятия «интерфейс» и «юзабилити», связь между ними, влияние друг на друга.",
  49: "Назначение пользовательского интерфейса. Семь свойств пользовательского интерфейса.",
  50: "Показатели, оценивающие качество интерфейса. Правила создания эффективного пользовательского интерфейса.",
  51: "Аналитический, процессный, архитектурный аспекты успешного создания прикладных программных систем.",
  52: "Инструментальный и командный аспекты успешного создания прикладных программных систем."
};

const MODULES = [
  { id: "m1", name: "1. CASE-технология и проекты", qs: [1,2,3,4,5,6,7,45] },
  { id: "m2", name: "2. UP, UML и требования", qs: [8,9,10] },
  { id: "m3", name: "3. Диаграммы UML", qs: [11,12,13,14,15,16,17,18] },
  { id: "m4", name: "4. Шаблоны и паттерны", qs: [19,20,21,22,23,24,25] },
  { id: "m5", name: "5. Модульность и проектирование", qs: [26,27,28,29,30,31,32] },
  { id: "m6", name: "6. Rational Rose и XDE", qs: [33,34,35,36] },
  { id: "m7", name: "7. Риски, RUP и Oracle", qs: [37,38,39,40,41,42,43,44] },
  { id: "m8", name: "8. ИС, интерфейс и аспекты", qs: [46,47,48,49,50,51,52] }
];

const COMPARE_ROWS = [
  ["UML и RUP", "UML — язык/нотация моделирования; RUP — процесс/методология разработки."],
  ["UP и RUP", "UP — общий каркас унифицированного процесса; RUP — конкретная методология и база знаний Rational."],
  ["Масштаб проекта и Треугольник успеха", "Масштаб: Цель — Время — Деньги. Треугольник успеха: Нотация — Процесс — Инструмент."],
  ["Use Case и Activity", "Use Case перечисляет функции системы для акторов; Activity показывает поток действий и ветвления."],
  ["Statechart и Activity", "Statechart описывает дискретные состояния объекта и события; Activity — шаги процесса/алгоритма."],
  ["Sequence и Collaboration", "Sequence делает акцент на времени (сверху вниз); Collaboration — на структурных связях объектов и нумерации."],
  ["Class и Component", "Class — логическая модель классов и отношений; Component — физические модули/файлы и зависимости."],
  ["Component и Deployment", "Component — состав программных модулей; Deployment — аппаратные узлы, сеть и размещение процессов."],
  ["Association и Dependency", "Association — структурная связь (ссылка/поле); Dependency — временное использование (параметр/вызов)."],
  ["Aggregation и Composition", "Aggregation — слабое владение (часть живёт сама); Composition — сильное владение (общий жизненный цикл)."],
  ["Boundary, Entity, Control", "Boundary — граница с внешним миром; Entity — хранение данных; Control — координация сценария."],
  ["Связность и Сцепление", "Связность (Cohesion) — сила связей ВНУТРИ модуля (стремимся к высокой). Сцепление (Coupling) — МЕЖДУ модулями (к слабому)."],
  ["Первичные/Детальные vs Функц./Нефункц.", "Оси независимы: детализация задаёт глубину описания, тип — ЧТО делает система или КАК качественно работает."],
  ["RUP и Oracle CDM", "RUP построен вокруг фаз/итераций/прецедентов и архитектуры; Oracle CDM — вокруг этапов, процессов, данных и БД."],
  ["Rational Rose и Rational XDE", "Rose универсальнее по языкам генерации кода; XDE встроен в Visual Studio .NET и синхронизирует C#/VB-код."],
  ["CASE-средство / система / технология / индустрия", "Средство — инструмент; система — комплекс инструментов; технология — методика+инструменты; индустрия — отрасль."]
];

const ORAL_STEPS = [
  "1. Дал(а) точное определение ключевого понятия",
  "2. Назвал(а) назначение и какую задачу решает",
  "3. Перечислил(а) элементы, типы, этапы или формулы",
  "4. Объяснил(а) принцип работы / взаимосвязи",
  "5. Привёл(а) конкретный пример (из лекции или свой)",
  "6. Сделал(а) вывод или сравнил(а) со смежным понятием"
];

const STORE_KEY = "ootp_exam_v1";
const defaultState = () => ({
  theme: "light",
  mastered: {},
  quizStats: {},
  mistakes: [], // [{qId, idx}]
  notes: {},
  practiceDone: {},
  oralChecks: {},
  sortMode: "num",
  onlyLoaded: false
});

let state = loadState();
let dataMap = {};
let activeView = "dashboard";
let activeQId = null;
let activeTab = "theory";
let timerHandle = null;
let timerSec = 180;
let timerRunning = false;
let flashIdx = 0;
let flashList = [];
let examSession = null;

function loadState() {
  try { return Object.assign(defaultState(), JSON.parse(localStorage.getItem(STORE_KEY) || "{}")); }
  catch { return defaultState(); }
}
function saveState() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch {}
  updateBadges();
}
function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
}
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function norm(s) {
  return String(s || "").toLowerCase().replace(/ё/g, "е").replace(/[«»"'`.,:;!?()\-—–]/g, " ").replace(/\s+/g, " ").trim();
}
function toast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.classList.add("hidden"), 2400);
}
function getModuleOf(id) {
  return MODULES.find(m => m.qs.includes(Number(id))) || MODULES[0];
}
function getTotalQuizCount() {
  return window.EXAM_DATA.reduce((s, q) => s + (q.quiz ? q.quiz.length : 0), 0);
}

function init() {
  window.EXAM_DATA.sort((a, b) => a.id - b.id);
  dataMap = {};
  window.EXAM_DATA.forEach(item => { dataMap[item.id] = item; });

  document.documentElement.setAttribute("data-theme", state.theme);
  document.getElementById("btnTheme").textContent = state.theme === "dark" ? "☀️" : "🌙";

  bindGlobalEvents();
  updateBadges();
  renderSidebar();
  renderView();
}

function bindGlobalEvents() {
  document.getElementById("btnTheme").addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", state.theme);
    document.getElementById("btnTheme").textContent = state.theme === "dark" ? "☀️" : "🌙";
    saveState();
  });

  document.getElementById("goHome").addEventListener("click", () => goToView("dashboard"));
  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.addEventListener("click", () => goToView(btn.dataset.view));
  });

  document.getElementById("searchInput").addEventListener("input", renderSidebar);
  document.querySelectorAll(".pill-btn[data-sort]").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.sort === state.sortMode);
    btn.addEventListener("click", () => {
      state.sortMode = btn.dataset.sort;
      document.querySelectorAll(".pill-btn[data-sort]").forEach(b => b.classList.toggle("active", b === btn));
      saveState();
      renderSidebar();
    });
  });

  const olBtn = document.getElementById("btnOnlyLoaded");
  olBtn.classList.toggle("active", state.onlyLoaded);
  olBtn.textContent = state.onlyLoaded ? "Готовые" : "Все";
  olBtn.addEventListener("click", () => {
    state.onlyLoaded = !state.onlyLoaded;
    olBtn.classList.toggle("active", state.onlyLoaded);
    olBtn.textContent = state.onlyLoaded ? "Готовые" : "Все";
    saveState();
    renderSidebar();
  });

  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("sidebarOverlay");
  document.getElementById("btnMenu").addEventListener("click", () => {
    sidebar.classList.toggle("open");
    overlay.classList.toggle("hidden", !sidebar.classList.contains("open"));
  });
  overlay.addEventListener("click", closeMobileMenu);
}

function closeMobileMenu() {
  document.getElementById("sidebar").classList.remove("open");
  document.getElementById("sidebarOverlay").classList.add("hidden");
}

function updateBadges() {
  const mCount = Object.keys(state.mastered).filter(k => state.mastered[k]).length;
  document.getElementById("sideMastered").textContent = mCount;
  const pct = Math.round((mCount / 52) * 100);
  document.getElementById("sidePct").textContent = pct + "%";
  document.getElementById("sideBarFill").style.width = pct + "%";

  const mb = document.getElementById("mistakeBadge");
  const validMistakes = state.mistakes.filter(m => dataMap[m.qId] && dataMap[m.qId].quiz[m.idx]);
  if (validMistakes.length !== state.mistakes.length) state.mistakes = validMistakes;
  mb.textContent = validMistakes.length;
  mb.classList.toggle("hidden", validMistakes.length === 0);
}

function goToView(view) {
  stopTimer();
  activeView = view;
  if (view !== "question") activeQId = null;
  document.querySelectorAll(".nav-btn").forEach(b => b.classList.toggle("active", b.dataset.view === view));
  closeMobileMenu();
  renderSidebar();
  renderView();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openQuestion(id, tab = "theory") {
  stopTimer();
  activeView = "question";
  activeQId = Number(id);
  activeTab = tab;
  document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
  closeMobileMenu();
  renderSidebar();
  renderView();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderSidebar() {
  const container = document.getElementById("questionList");
  const query = norm(document.getElementById("searchInput").value);
  const matchId = (id) => {
    if (state.onlyLoaded && !dataMap[id]) return false;
    if (!query) return true;
    const t = norm(id + " " + QUESTION_TITLES[id]);
    if (t.includes(query)) return true;
    const d = dataMap[id];
    if (d && norm((d.short || "") + " " + (d.theory || "").replace(/<[^>]+>/g, " ")).includes(query)) return true;
    return false;
  };

  const makeItem = (id) => {
    const loaded = !!dataMap[id];
    const mastered = !!state.mastered[id];
    const st = state.quizStats[id];
    const meta = loaded
      ? (st && st.total ? `${Math.round((st.right / st.total) * 100)}%` : `${dataMap[id].quiz.length} вопр.`)
      : "⏳";
    return `<button class="q-item ${activeQId===id?"active":""} ${mastered?"mastered":""} ${!loaded?"pending":""}" data-qid="${id}">
      <span class="q-num">${id}</span>
      <span>${esc(QUESTION_TITLES[id])}</span>
      <span class="q-meta">${meta}</span>
    </button>`;
  };

  let html = "";
  if (state.sortMode === "mod") {
    MODULES.forEach(m => {
      const ids = m.qs.filter(matchId);
      if (!ids.length) return;
      html += `<div class="mod-heading">${esc(m.name)}</div>` + ids.map(makeItem).join("");
    });
  } else {
    for (let i = 1; i <= 52; i++) if (matchId(i)) html += makeItem(i);
  }
  container.innerHTML = html || `<div style="padding:16px;color:var(--text-muted);font-size:13px">Ничего не найдено</div>`;
  container.querySelectorAll(".q-item").forEach(btn => {
    btn.addEventListener("click", () => openQuestion(btn.dataset.qid, "theory"));
  });
}

function renderView() {
  const main = document.getElementById("main");
  if (activeView === "dashboard") return renderDashboard(main);
  if (activeView === "question") return renderQuestion(main);
  if (activeView === "exam") return renderExam(main);
  if (activeView === "flashcards") return renderFlashcards(main);
  if (activeView === "mistakes") return renderMistakes(main);
  if (activeView === "compare") return renderCompare(main);
  if (activeView === "cheats") return window.renderAllCheats(main);
}

/* ---------- DASHBOARD ---------- */
function renderDashboard(main) {
  const loaded = window.EXAM_DATA.length;
  const totalQuiz = getTotalQuizCount();
  const mCount = Object.values(state.mastered).filter(Boolean).length;
  let right = 0, total = 0;
  Object.values(state.quizStats).forEach(s => { right += s.right || 0; total += s.total || 0; });
  const acc = total ? Math.round((right / total) * 100) + "%" : "—";

  const modCards = MODULES.map(m => {
    const lInMod = m.qs.filter(id => dataMap[id]).length;
    const mInMod = m.qs.filter(id => state.mastered[id]).length;
    const qCnt = m.qs.reduce((s, id) => s + (dataMap[id] ? dataMap[id].quiz.length : 0), 0);
    const pct = Math.round((mInMod / m.qs.length) * 100);
    return `<div class="mod-card">
      <h3>${esc(m.name)}</h3>
      <div class="mod-card-sub">Вопросов: ${m.qs.length} • Загружено: ${lInMod} • Тестов: ${qCnt}</div>
      <div class="bar"><div class="bar-fill" style="width:${pct}%"></div></div>
      <div class="btn-row">
        <button class="btn btn-sm btn-primary" data-open="${m.qs[0]}">Открыть</button>
        ${lInMod ? `<button class="btn btn-sm" data-modquiz="${m.id}">Опрос модуля</button>` : ""}
      </div>
    </div>`;
  }).join("");

  main.innerHTML = `
    <div class="hero">
      <h1>ООТП и стандарты проектирования, ч. 2</h1>
      <p>Тренажёр по всем 52 вопросам экзамена: структурированная теория с формулами и примерами из лекций, векторные схемы UML, интерактивная практика, большой банк тестов и подготовка устных ответов (с копированием в чат для проверки).</p>
      <div class="btn-row" style="margin-top:16px">
        <button class="btn btn-primary" id="dStartNext">▶ Продолжить изучение</button>
        <button class="btn btn-teal" id="dStartExam">🎲 Тянуть билет</button>
        <button class="btn" id="dOpenFlash">⚡ Флеш-карточки</button>
      </div>
    </div>

    <div class="stats-grid">
      <div class="stat-card"><div class="stat-val">${mCount} / 52</div><div class="stat-lbl">Вопросов освоено</div></div>
      <div class="stat-card"><div class="stat-val">${loaded} / 52</div><div class="stat-lbl">Разделов загружено</div></div>
      <div class="stat-card"><div class="stat-val">${totalQuiz}</div><div class="stat-lbl">Вопросов в банке тестов</div></div>
      <div class="stat-card"><div class="stat-val">${acc}</div><div class="stat-lbl">Точность ответов (${right}/${total})</div></div>
    </div>

    ${loaded < 52 ? `<div class="t-note"><strong>Подсказка по данным:</strong> сейчас загружено ${loaded} из 52 разделов (файл <code>data-1.js</code>). Когда добавишь <code>data-2.js</code>, <code>data-3.js</code> и <code>data-4.js</code>, автоматически откроются все 52 билета и полный банк тестов!</div>` : ""}

    <div class="card">
      <h2 style="margin:0 0 14px;font-size:18px">Модули курса</h2>
      <div class="mod-grid">${modCards}</div>
    </div>

    <div class="card">
      <h2 style="margin:0 0 10px;font-size:17px">Как тренировать устные ответы</h2>
      <p style="margin:0 0 10px;color:var(--text-muted)">Открой любой вопрос → вкладка <strong>«🎙 Устный ответ»</strong> → запусти таймер (3–5 мин), проговори или напиши свой ответ по 6-шаговому плану → нажми <strong>«Скопировать для проверки в чате»</strong> и вставь сюда. Я проверю по 10-балльной шкале как строгий преподаватель!</p>
      <div class="btn-row">
        <button class="btn btn-sm" id="btnExport">💾 Экспорт прогресса</button>
        <button class="btn btn-sm btn-danger" id="btnReset">🗑 Сбросить прогресс</button>
      </div>
    </div>
  `;

  document.getElementById("dStartNext").addEventListener("click", () => {
    const next = window.EXAM_DATA.find(q => !state.mastered[q.id]) || window.EXAM_DATA[0];
    if (next) openQuestion(next.id, "theory");
  });
  document.getElementById("dStartExam").addEventListener("click", () => goToView("exam"));
  document.getElementById("dOpenFlash").addEventListener("click", () => goToView("flashcards"));
  document.getElementById("dOpenCheats").addEventListener("click", () => goToView("cheats"));
  main.querySelectorAll("[data-open]").forEach(b => b.addEventListener("click", () => openQuestion(b.dataset.open)));
  main.querySelectorAll("[data-modquiz]").forEach(b => b.addEventListener("click", () => startModuleQuiz(b.dataset.modquiz)));

  document.getElementById("btnExport").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "ootp-progress.json";
    a.click();
    toast("Прогресс сохранён в файл");
  });
  document.getElementById("btnReset").addEventListener("click", () => {
    if (!confirm("Сбросить весь прогресс, черновики и статистику тестов?")) return;
    state = defaultState();
    saveState();
    renderSidebar();
    renderView();
    toast("Прогресс сброшен");
  });
}

/* ---------- QUESTION VIEW ---------- */
function renderQuestion(main) {
  const id = activeQId;
  const item = dataMap[id];
  const mod = getModuleOf(id);

  if (!item) {
    const diag = getFallbackDiagramKey(id);
    main.innerHTML = `
      <div class="q-header">
        <div class="q-crumb"><span class="chip chip-acc">Вопрос №${id}</span><span class="chip">${esc(mod.name)}</span></div>
        <h1>${esc(QUESTION_TITLES[id])}</h1>
      </div>
      <div class="card">
        <div class="t-note">Подробная теория, практика и банк тестов для этого вопроса находятся в следующем файле данных (<code>data-${id<=25?2:id<=40?3:4}.js</code>). Запроси следующую часть в чате — и раздел активируется автоматически!</div>
        ${diag && window.DIAGRAMS[diag] ? renderDiagramHtml(diag) : ""}
      </div>
      <div class="q-footer">
        ${id > 1 ? `<button class="btn" data-nav="${id-1}">← Вопрос ${id-1}</button>` : `<span></span>`}
        ${id < 52 ? `<button class="btn btn-primary" data-nav="${id+1}">Вопрос ${id+1} →</button>` : `<span></span>`}
      </div>`;
    main.querySelectorAll("[data-nav]").forEach(b => b.addEventListener("click", () => openQuestion(b.dataset.nav)));
    return;
  }

  const mastered = !!state.mastered[id];
  const st = state.quizStats[id];
  main.innerHTML = `
    <div class="q-header">
      <div class="q-crumb">
        <span class="chip chip-acc">Вопрос №${id}</span>
        <span class="chip">${esc(mod.name)}</span>
        ${st && st.total ? `<span class="chip chip-ok">Тест: ${st.right}/${st.total}</span>` : ""}
        ${state.practiceDone[id] ? `<span class="chip chip-ok">Практика ✓</span>` : ""}
      </div>
      <h1>${esc(item.title || QUESTION_TITLES[id])}</h1>
      <div class="q-actions">
        <span style="font-size:13px;color:var(--text-muted)">${esc(item.short || "")}</span>
        <button class="btn btn-sm ${mastered ? "btn-success" : ""}" id="btnMaster">
          ${mastered ? "✓ Освоено" : "○ Отметить освоенным"}
        </button>
      </div>
    </div>

    <div class="tabs">
      <button class="tab-btn ${activeTab==="theory"?"active":""}" data-tab="theory">📖 Теория</button>
      <button class="tab-btn ${activeTab==="diagram"?"active":""}" data-tab="diagram">🖼 Схемы</button>
      <button class="tab-btn ${activeTab==="practice"?"active":""}" data-tab="practice">🛠 Практика</button>
      <button class="tab-btn ${activeTab==="quiz"?"active":""}" data-tab="quiz">❓ Опрос (${item.quiz.length})</button>
      <button class="tab-btn ${activeTab==="oral"?"active":""}" data-tab="oral">🎙 Устный ответ</button>
    </div>

    <div id="tabBody"></div>

    <div class="q-footer">
      ${id > 1 ? `<button class="btn" data-nav="${id-1}">← Вопрос ${id-1}</button>` : `<span></span>`}
      ${id < 52 ? `<button class="btn btn-primary" data-nav="${id+1}">Вопрос ${id+1} →</button>` : `<span></span>`}
    </div>
  `;

  document.getElementById("btnMaster").addEventListener("click", () => {
    state.mastered[id] = !state.mastered[id];
    saveState();
    renderSidebar();
    renderQuestion(main);
  });
  main.querySelectorAll(".tab-btn").forEach(b => {
    b.addEventListener("click", () => {
      stopTimer();
      activeTab = b.dataset.tab;
      main.querySelectorAll(".tab-btn").forEach(x => x.classList.toggle("active", x === b));
      renderTabBody(item);
    });
  });
  main.querySelectorAll("[data-nav]").forEach(b => b.addEventListener("click", () => openQuestion(b.dataset.nav)));

  renderTabBody(item);
}

function getFallbackDiagramKey(id) {
  if (id===1||id===45) return "case-paradigm";
  if (id===2) return "case-criteria";
  if (id===3||id===4) return "two-triangles";
  if (id>=5&&id<=7) return "methodologies";
  if (id===8||id===20) return "up-principles";
  if (id===9) return "uml-taxonomy";
  if (id===10) return "requirements";
  if (id===11) return "use-case";
  if (id===12) return "deployment";
  if (id===13) return "statechart";
  if (id===14||id===47) return "activity";
  if (id===15) return "sequence";
  if (id===16) return "collaboration";
  if (id===17) return "component";
  if (id===18) return "class-relations";
  if (id===23) return "facade-uml";
  if (id===24) return "observer-uml";
  if (id===31) return "analysis-bce";
  if (id===32) return "subsystems";
  if (id===33||id===34) return "roundtrip";
  if (id===35||id===36) return "web-model";
  if (id>=38&&id<=41) return "rup-matrix";
  if (id>=42&&id<=44) return "oracle-cdm";
  if (id>=48&&id<=50) return "ui-usability";
  if (id===51||id===52) return "five-aspects";
  return null;
}

function renderDiagramHtml(key) {
  const d = window.DIAGRAMS[key];
  if (!d) return "";
  return `<div class="diagram-box" style="margin-bottom:16px">
    <div class="diagram-title">${esc(d.title)}</div>
    ${d.svg}
    <div class="diagram-cap">${esc(d.caption)}</div>
  </div>`;
}

function renderTabBody(item) {
  const body = document.getElementById("tabBody");
  if (activeTab === "theory") {
    const diagKeys = Array.isArray(item.diagrams) ? item.diagrams : (item.diagram ? [item.diagram] : []);
    body.innerHTML = `<div class="card theory">
      ${item.theory}
      ${item.pitfalls ? `<div class="t-note"><strong>⚠️ Частые ловушки на экзамене:</strong> ${item.pitfalls}</div>` : ""}
      ${diagKeys.length ? `<div style="margin-top:16px">${renderDiagramHtml(diagKeys[0])}</div>` : ""}
      <div class="btn-row" style="margin-top:16px">
        <button class="btn btn-primary" data-jump="practice">Перейти к практике →</button>
        <button class="btn btn-teal" data-jump="quiz">Пройти опрос (${item.quiz.length}) →</button>
      </div>
    </div>`;
    body.querySelectorAll("[data-jump]").forEach(b => b.addEventListener("click", () => {
      activeTab = b.dataset.jump;
      document.querySelectorAll(".tab-btn").forEach(x => x.classList.toggle("active", x.dataset.tab === activeTab));
      renderTabBody(item);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }));
    return;
  }

  if (activeTab === "diagram") {
    const diagKeys = Array.isArray(item.diagrams) ? item.diagrams : (item.diagram ? [item.diagram] : [getFallbackDiagramKey(item.id)].filter(Boolean));
    body.innerHTML = diagKeys.map(renderDiagramHtml).join("") || `<div class="card">Для этого вопроса схема готовится.</div>`;
    return;
  }

  if (activeTab === "practice") return renderPractice(body, item);
  if (activeTab === "quiz") return renderQuizPanel(body, item.quiz.map((q, idx) => ({ qId: item.id, idx, item: q })), `Опрос по вопросу №${item.id}`, item.id);
  if (activeTab === "oral") return renderOral(body, item);
}

/* ---------- PRACTICE ENGINE ---------- */
function renderPractice(body, item) {
  const p = item.practice;
  if (!p) { body.innerHTML = `<div class="card">Практика скоро будет добавлена.</div>`; return; }

  const markDone = () => { state.practiceDone[item.id] = true; saveState(); renderSidebar(); };

  if (p.type === "classify") {
    let selectedChip = null;
    const assigned = {}; // itemIdx -> bucketIdx
    const draw = (checked = false) => {
      const poolHtml = p.items.map((it, i) => assigned[i] === undefined
        ? `<div class="p-chip ${selectedChip===i?"selected":""}" data-chip="${i}">${esc(it.text)}</div>` : "").join("");
      const bucketsHtml = p.buckets.map((b, bi) => {
        const inside = p.items.map((it, i) => assigned[i] === bi
          ? `<div class="p-chip ${checked ? (it.bucket===bi?"ok":"bad") : (selectedChip===i?"selected":"")}" data-chip="${i}" title="Нажми, чтобы вернуть или переложить">${esc(it.text)}${checked && it.bucket!==bi ? ` <small>(верно: ${esc(p.buckets[it.bucket])})</small>` : ""}</div>`
          : "").join("");
        return `<div class="bucket" data-bucket="${bi}"><div class="bucket-title">${esc(b)}</div><div class="bucket-items">${inside}</div></div>`;
      }).join("");

      const allPlaced = Object.keys(assigned).length === p.items.length;
      let resHtml = "";
      if (checked) {
        const right = p.items.filter((it, i) => assigned[i] === it.bucket).length;
        resHtml = `<div class="${right===p.items.length?"t-ok":"t-note"}">Результат: <strong>${right} / ${p.items.length}</strong>.${right===p.items.length?" Отлично!":""}</div>`;
        if (right === p.items.length) markDone();
      }
      body.innerHTML = `<div class="card">
        <h3 style="margin:0 0 6px">${esc(p.title)}</h3>
        <p style="margin:0 0 12px;color:var(--text-muted)">${esc(p.prompt)} <em>(Кликни карточку → кликни нужную группу.)</em></p>
        <div class="pool-chips">${poolHtml || `<span style="color:var(--text-muted);font-size:13px">Все элементы распределены!</span>`}</div>
        <div class="bucket-grid">${bucketsHtml}</div>
        ${resHtml}
        <div class="btn-row">
          <button class="btn btn-primary" id="pCheck" ${allPlaced?"":"disabled"}>Проверить</button>
          <button class="btn" id="pReset">Сбросить</button>
        </div>
      </div>`;

      body.querySelectorAll("[data-chip]").forEach(el => {
        el.addEventListener("click", (e) => {
          e.stopPropagation();
          const i = Number(el.dataset.chip);
          selectedChip = (selectedChip === i) ? null : i;
          draw(false);
        });
      });
      body.querySelectorAll("[data-bucket]").forEach(el => {
        el.addEventListener("click", () => {
          if (selectedChip === null) return;
          assigned[selectedChip] = Number(el.dataset.bucket);
          selectedChip = null;
          draw(false);
        });
      });
      body.querySelector("#pCheck").addEventListener("click", () => draw(true));
      body.querySelector("#pReset").addEventListener("click", () => { Object.keys(assigned).forEach(k => delete assigned[k]); selectedChip = null; draw(false); });
    };
    draw(false);
    return;
  }

  if (p.type === "order") {
    let cur = shuffle(p.steps.map((text, idx) => ({ text, idx })));
    const draw = (checked = false) => {
      const right = cur.filter((x, pos) => x.idx === pos).length;
      if (checked && right === p.steps.length) markDone();
      body.innerHTML = `<div class="card">
        <h3 style="margin:0 0 6px">${esc(p.title)}</h3>
        <p style="margin:0 0 12px;color:var(--text-muted)">${esc(p.prompt)}</p>
        <div class="order-list">${cur.map((x, pos) => `
          <div class="order-row ${checked ? (x.idx===pos?"ok":"bad") : ""}">
            <span class="order-idx">${pos+1}.</span>
            <span class="order-text">${esc(x.text)}</span>
            <span class="order-btns">
              <button class="btn btn-sm" data-up="${pos}" ${pos===0?"disabled":""}>↑</button>
              <button class="btn btn-sm" data-dn="${pos}" ${pos===cur.length-1?"disabled":""}>↓</button>
            </span>
          </div>`).join("")}</div>
        ${checked ? `<div class="${right===p.steps.length?"t-ok":"t-note"}">Правильно на местах: <strong>${right}/${p.steps.length}</strong>. ${esc(p.exp || "")}</div>` : ""}
        <div class="btn-row">
          <button class="btn btn-primary" id="oCheck">Проверить порядок</button>
          <button class="btn" id="oShow">Показать эталон</button>
          <button class="btn" id="oShuffle">Перемешать</button>
        </div>
      </div>`;
      body.querySelectorAll("[data-up]").forEach(b => b.addEventListener("click", () => {
        const i = Number(b.dataset.up); [cur[i-1], cur[i]] = [cur[i], cur[i-1]]; draw(false);
      }));
      body.querySelectorAll("[data-dn]").forEach(b => b.addEventListener("click", () => {
        const i = Number(b.dataset.dn); [cur[i+1], cur[i]] = [cur[i], cur[i+1]]; draw(false);
      }));
      body.querySelector("#oCheck").addEventListener("click", () => draw(true));
      body.querySelector("#oShow").addEventListener("click", () => { cur = p.steps.map((text, idx) => ({ text, idx })); draw(true); });
      body.querySelector("#oShuffle").addEventListener("click", () => { cur = shuffle(cur); draw(false); });
    };
    draw(false);
    return;
  }

  if (p.type === "match") {
    const defs = shuffle(p.pairs.map((pair, idx) => ({ text: pair[1], idx })));
    const picks = {};
    const draw = (checked = false) => {
      let right = 0;
      const rows = p.pairs.map((pair, i) => {
        const ok = picks[i] !== undefined && Number(picks[i]) === i;
        if (ok) right++;
        return `<div class="match-row ${checked ? (ok?"ok":"bad") : ""}">
          <div><strong>${esc(pair[0])}</strong></div>
          <select data-match="${i}">
            <option value="">— Выбери соответствие —</option>
            ${defs.map(d => `<option value="${d.idx}" ${String(picks[i])===String(d.idx)?"selected":""}>${esc(d.text)}</option>`).join("")}
          </select>
        </div>`;
      }).join("");
      if (checked && right === p.pairs.length) markDone();
      body.innerHTML = `<div class="card">
        <h3 style="margin:0 0 6px">${esc(p.title)}</h3>
        <p style="margin:0 0 12px;color:var(--text-muted)">${esc(p.prompt)}</p>
        ${rows}
        ${checked ? `<div class="${right===p.pairs.length?"t-ok":"t-note"}">Верно: <strong>${right} / ${p.pairs.length}</strong></div>` : ""}
        <div class="btn-row" style="margin-top:10px">
          <button class="btn btn-primary" id="mCheck">Проверить</button>
          <button class="btn" id="mReset">Сбросить</button>
        </div>
      </div>`;
      body.querySelectorAll("[data-match]").forEach(s => s.addEventListener("change", () => { picks[s.dataset.match] = s.value === "" ? undefined : s.value; }));
      body.querySelector("#mCheck").addEventListener("click", () => draw(true));
      body.querySelector("#mReset").addEventListener("click", () => { Object.keys(picks).forEach(k => delete picks[k]); draw(false); });
    };
    draw(false);
    return;
  }

  // Default: case study
  body.innerHTML = `<div class="card">
    <h3 style="margin:0 0 8px">${esc(p.title)}</h3>
    <div class="t-def">${esc(p.prompt)}</div>
    <textarea class="oral-area" id="caseDraft" placeholder="Запиши своё решение или ход рассуждений..."></textarea>
    <div class="btn-row">
      <button class="btn" id="cHint">💡 Подсказка</button>
      <button class="btn btn-primary" id="cSol">Показать эталонное решение</button>
      <button class="btn btn-teal" id="cDone">Отметить практику выполненной</button>
    </div>
    <div id="cHintBox" class="t-note hidden" style="margin-top:12px">${esc(p.hint || "")}</div>
    <div id="cSolBox" class="t-ok hidden" style="margin-top:12px"><strong>Эталон:</strong><br>${p.solution}</div>
  </div>`;
  body.querySelector("#cHint").addEventListener("click", () => body.querySelector("#cHintBox").classList.toggle("hidden"));
  body.querySelector("#cSol").addEventListener("click", () => body.querySelector("#cSolBox").classList.toggle("hidden"));
  body.querySelector("#cDone").addEventListener("click", () => { markDone(); toast("Практика отмечена выполненной!"); });
}

/* ---------- QUIZ ENGINE ---------- */
function renderQuizPanel(container, entries, heading, trackQId = null, allowClearMistakes = false) {
  let score = 0, answered = 0;
  const total = entries.length;
  const prepared = entries.map((e, pos) => {
    const t = e.item.t || "mcq";
    if (t === "mcq") {
      const opts = shuffle(e.item.opts.map((text, oi) => ({ text, correct: oi === e.item.a })));
      return { ...e, pos, t, opts };
    }
    return { ...e, pos, t };
  });

  const drawHeader = () => {
    const hdr = container.querySelector("#qSummary");
    if (hdr) hdr.innerHTML = `Отвечено: <strong>${answered}/${total}</strong> • Верно: <strong>${score}</strong> ${answered===total && total ? `(${Math.round(score/total*100)}%)` : ""}`;
  };

  container.innerHTML = `<div class="card">
    <div class="quiz-head">
      <div>
        <h3 style="margin:0">${esc(heading)}</h3>
        <div id="qSummary" style="font-size:13px;color:var(--text-muted)">Отвечено: <strong>0/${total}</strong> • Верно: <strong>0</strong></div>
      </div>
      <div class="btn-row">
        <button class="btn btn-sm" id="qReshuffle">🔀 Перемешать заново</button>
        ${allowClearMistakes ? `<button class="btn btn-sm btn-danger" id="qClearMist">Очистить ошибки</button>` : ""}
      </div>
    </div>
    <div id="qCards">${prepared.map(p => {
      const typeLabel = p.t === "tf" ? "Верно / Неверно" : p.t === "input" ? "Ввод термина" : "Выбор ответа";
      const qRef = trackQId === null ? `<span class="chip" style="margin-right:4px">№${p.qId}</span>` : "";
      let body = "";
      if (p.t === "mcq") {
        body = `<div class="quiz-opts">${p.opts.map((o, oi) => `<button class="opt-btn" data-p="${p.pos}" data-oi="${oi}">${esc(o.text)}</button>`).join("")}</div>`;
      } else if (p.t === "tf") {
        body = `<div class="quiz-opts" style="grid-template-columns:1fr 1fr">
          <button class="opt-btn" data-p="${p.pos}" data-tf="true">✓ Верно</button>
          <button class="opt-btn" data-p="${p.pos}" data-tf="false">✕ Неверно</button>
        </div>`;
      } else {
        body = `<div class="quiz-input-row">
          <input type="text" data-inp="${p.pos}" placeholder="${esc(p.item.placeholder || "Введи ответ...")}">
          <button class="btn btn-primary" data-chk="${p.pos}">Проверить</button>
        </div>`;
      }
      return `<div class="quiz-card" id="qc_${p.pos}">
        <div class="quiz-q"><span class="quiz-type">${typeLabel}</span><span>${qRef}${esc(p.item.q)}</span></div>
        ${body}
        <div class="quiz-exp hidden" id="qe_${p.pos}"></div>
      </div>`;
    }).join("")}</div>
  </div>`;

  const recordResult = (p, isOk) => {
    answered++;
    if (isOk) {
      score++;
      state.mistakes = state.mistakes.filter(m => !(m.qId === p.qId && m.idx === p.idx));
    } else {
      if (!state.mistakes.some(m => m.qId === p.qId && m.idx === p.idx)) {
        state.mistakes.push({ qId: p.qId, idx: p.idx });
      }
    }
    if (trackQId !== null && answered === total) {
      state.quizStats[trackQId] = { right: score, total };
      saveState();
      renderSidebar();
    } else {
      saveState();
    }
    drawHeader();
    const expEl = container.querySelector(`#qe_${p.pos}`);
    expEl.classList.remove("hidden");
    expEl.classList.add(isOk ? "ok" : "bad");
    expEl.innerHTML = `<strong>${isOk ? "✓ Верно!" : "✕ Неверно."}</strong> ${esc(p.item.exp || "")}`;
  };

  prepared.forEach(p => {
    const card = container.querySelector(`#qc_${p.pos}`);
    if (p.t === "mcq") {
      card.querySelectorAll(".opt-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          const oi = Number(btn.dataset.oi);
          const isOk = p.opts[oi].correct;
          card.querySelectorAll(".opt-btn").forEach((b, bi) => {
            b.disabled = true;
            if (p.opts[bi].correct) b.classList.add("correct");
            else if (bi === oi) b.classList.add("wrong");
          });
          recordResult(p, isOk);
        });
      });
    } else if (p.t === "tf") {
      card.querySelectorAll(".opt-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          const val = btn.dataset.tf === "true";
          const isOk = val === p.item.a;
          card.querySelectorAll(".opt-btn").forEach(b => {
            b.disabled = true;
            if ((b.dataset.tf === "true") === p.item.a) b.classList.add("correct");
            else if (b === btn) b.classList.add("wrong");
          });
          recordResult(p, isOk);
        });
      });
    } else {
      const inp = card.querySelector(`[data-inp="${p.pos}"]`);
      const chk = card.querySelector(`[data-chk="${p.pos}"]`);
      const submit = () => {
        if (chk.disabled) return;
        const user = norm(inp.value);
        const okList = p.item.ans.map(norm);
        const isOk = user.length > 0 && okList.some(a => user === a || (a.length >= 4 && user.includes(a)));
        inp.disabled = true; chk.disabled = true;
        if (!isOk) inp.value += `  (ответ: ${p.item.ans[0]})`;
        recordResult(p, isOk);
      };
      chk.addEventListener("click", submit);
      inp.addEventListener("keydown", e => { if (e.key === "Enter") submit(); });
    }
  });

  container.querySelector("#qReshuffle").addEventListener("click", () => {
    renderQuizPanel(container, shuffle(entries), heading, trackQId, allowClearMistakes);
  });
  const clr = container.querySelector("#qClearMist");
  if (clr) clr.addEventListener("click", () => {
    state.mistakes = []; saveState(); renderMistakes(document.getElementById("main"));
  });
}

/* ---------- ORAL ANSWER TRAINER ---------- */
function renderOral(body, item) {
  const saved = state.notes[item.id] || "";
  const checks = state.oralChecks[item.id] || {};
  timerSec = 180; timerRunning = false;

  const fmt = (s) => `${String(Math.floor(s/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`;

  body.innerHTML = `<div class="card">
    <h3 style="margin:0 0 8px">Тренажёр устного ответа (Вопрос №${item.id})</h3>
    <div class="timer-box">
      <div class="timer-display" id="tDisp">${fmt(timerSec)}</div>
      <div class="btn-row">
        <button class="btn btn-sm btn-primary" id="tToggle">▶ Старт</button>
        <button class="btn btn-sm" data-set="180">3 мин</button>
        <button class="btn btn-sm" data-set="300">5 мин</button>
        <button class="btn btn-sm" id="tReset">Сброс</button>
      </div>
    </div>

    <div class="t-grid">
      <div class="t-card">
        <h4>Что обязательно упомянуть</h4>
        <ul>${(item.oralPlan || []).map(x => `<li>${esc(x)}</li>`).join("")}</ul>
      </div>
      <div class="t-card">
        <h4>Универсальная схема (6 шагов)</h4>
        <div class="checklist">${ORAL_STEPS.map((st, i) => `
          <label><input type="checkbox" data-chk="${i}" ${checks[i]?"checked":""}><span>${esc(st)}</span></label>
        `).join("")}</div>
      </div>
    </div>

    <h4 style="margin:14px 0 4px">Твой ответ (черновик сохраняется автоматически)</h4>
    <textarea class="oral-area" id="oralDraft" placeholder="Представь, что отвечаешь преподавателю на экзамене. Напиши ключевые определения, классификации, формулы, пример и вывод...">${esc(saved)}</textarea>

    <div class="btn-row">
      <button class="btn btn-teal" id="btnCopyChat">📋 Скопировать для проверки в чате</button>
      <button class="btn" id="btnClearDraft">Очистить черновик</button>
    </div>
    <p style="font-size:12.5px;color:var(--text-muted);margin-top:8px">После нажатия вставь скопированный текст сюда в чат — я проверю ответ, выставлю оценку /10 и подскажу, чего не хватает для пятёрки.</p>
  </div>`;

  const disp = body.querySelector("#tDisp");
  const tog = body.querySelector("#tToggle");
  tog.addEventListener("click", () => {
    if (timerRunning) { stopTimer(); tog.textContent = "▶ Старт"; }
    else {
      timerRunning = true; tog.textContent = "⏸ Пауза";
      timerHandle = setInterval(() => {
        if (timerSec > 0) { timerSec--; disp.textContent = fmt(timerSec); }
        else { stopTimer(); tog.textContent = "▶ Старт"; toast("⏰ Время вышло!"); }
      }, 1000);
    }
  });
  body.querySelectorAll("[data-set]").forEach(b => b.addEventListener("click", () => {
    stopTimer(); tog.textContent = "▶ Старт"; timerSec = Number(b.dataset.set); disp.textContent = fmt(timerSec);
  }));
  body.querySelector("#tReset").addEventListener("click", () => {
    stopTimer(); tog.textContent = "▶ Старт"; timerSec = 180; disp.textContent = fmt(timerSec);
  });

  body.querySelectorAll("[data-chk]").forEach(c => c.addEventListener("change", () => {
    state.oralChecks[item.id] = state.oralChecks[item.id] || {};
    state.oralChecks[item.id][c.dataset.chk] = c.checked;
    saveState();
  }));

  const draft = body.querySelector("#oralDraft");
  draft.addEventListener("input", () => { state.notes[item.id] = draft.value; saveState(); });

  body.querySelector("#btnCopyChat").addEventListener("click", async () => {
    const text = `Проверь мой устный ответ на экзаменационный вопрос по курсу «ООТП и стандарты проектирования, ч. 2».\n\nВопрос №${item.id}: ${QUESTION_TITLES[item.id]}\n\nМой ответ:\n${draft.value.trim() || "(пока пусто — впиши ответ)"}\n\nОцени по 10-балльной шкале: что раскрыто хорошо, чего не хватает по билету, какие есть неточности и как улучшить ответ на «отлично».`;
    try { await navigator.clipboard.writeText(text); toast("Скопировано! Вставь в чат для проверки"); }
    catch { prompt("Скопируй текст вручную:", text); }
  });
  body.querySelector("#btnClearDraft").addEventListener("click", () => {
    draft.value = ""; state.notes[item.id] = ""; saveState();
  });
}

function stopTimer() {
  if (timerHandle) { clearInterval(timerHandle); timerHandle = null; }
  timerRunning = false;
}

/* ---------- EXAM SIMULATOR ---------- */
function renderExam(main) {
  const loadedIds = window.EXAM_DATA.map(x => x.id);
  if (!loadedIds.length) { main.innerHTML = `<div class="card">Загрузи файлы данных (data-1.js).</div>`; return; }

  main.innerHTML = `
    <div class="hero">
      <h1>🎲 Экзаменационный симулятор</h1>
      <p>Вытяни случайный билет (2 вопроса + проверка) или запусти большой марафон-опрос по всем загруженным темам.</p>
    </div>
    <div class="card">
      <div class="btn-row">
        <button class="btn btn-primary" id="exTicket">Вытянуть билет (2 вопроса)</button>
        <button class="btn btn-teal" id="exQuiz15">Блиц-тест (15 случайных)</button>
        <button class="btn" id="exQuizAll">Полный марафон (${getTotalQuizCount()} вопр.)</button>
      </div>
    </div>
    <div id="exZone"></div>
  `;

  const zone = main.querySelector("#exZone");
  main.querySelector("#exTicket").addEventListener("click", () => {
    const pair = shuffle(loadedIds).slice(0, Math.min(2, loadedIds.length));
    const qEntries = [];
    pair.forEach(id => dataMap[id].quiz.forEach((item, idx) => qEntries.push({ qId: id, idx, item })));
    zone.innerHTML = `<div class="card">
      <h2 style="margin:0 0 12px">Твой билет</h2>
      ${pair.map((id, n) => `<div class="t-def" style="margin-bottom:10px">
        <strong>Вопрос ${n+1} (№${id}):</strong> ${esc(QUESTION_TITLES[id])}
        <div class="btn-row" style="margin-top:8px">
          <button class="btn btn-sm btn-primary" data-goq="${id}" data-tab="oral">Отвечать устно</button>
          <button class="btn btn-sm" data-goq="${id}" data-tab="theory">Открыть теорию</button>
        </div>
      </div>`).join("")}
    </div><div id="exSubQuiz"></div>`;
    zone.querySelectorAll("[data-goq]").forEach(b => b.addEventListener("click", () => openQuestion(b.dataset.goq, b.dataset.tab)));
    renderQuizPanel(zone.querySelector("#exSubQuiz"), shuffle(qEntries).slice(0, 10), "Проверочный тест по билету (10 вопросов)");
  });

  main.querySelector("#exQuiz15").addEventListener("click", () => {
    const all = [];
    window.EXAM_DATA.forEach(d => d.quiz.forEach((item, idx) => all.push({ qId: d.id, idx, item })));
    renderQuizPanel(zone, shuffle(all).slice(0, 15), "Блиц-тест: 15 случайных вопросов");
  });

  main.querySelector("#exQuizAll").addEventListener("click", () => {
    const all = [];
    window.EXAM_DATA.forEach(d => d.quiz.forEach((item, idx) => all.push({ qId: d.id, idx, item })));
    renderQuizPanel(zone, shuffle(all), `Полный марафон (${all.length} вопросов)`);
  });
}

function startModuleQuiz(modId) {
  const m = MODULES.find(x => x.id === modId);
  if (!m) return;
  const entries = [];
  m.qs.forEach(id => { if (dataMap[id]) dataMap[id].quiz.forEach((item, idx) => entries.push({ qId: id, idx, item })); });
  activeView = "exam";
  document.querySelectorAll(".nav-btn").forEach(b => b.classList.toggle("active", b.dataset.view === "exam"));
  renderQuizPanel(document.getElementById("main"), shuffle(entries), `Опрос по модулю: ${m.name} (${entries.length} вопр.)`);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ---------- FLASHCARDS ---------- */
function renderFlashcards(main) {
  if (!flashList.length) buildFlashList();
  const card = flashList[flashIdx % flashList.length];
  main.innerHTML = `
    <div class="hero">
      <h1>⚡ Карточки для быстрого повторения</h1>
      <p>Нажми на карточку, чтобы перевернуть. В колоде — все загруженные билеты и таблица «Не перепутай».</p>
    </div>
    <div style="text-align:center;color:var(--text-muted);font-size:13px">Карточка ${(flashIdx % flashList.length)+1} из ${flashList.length}</div>
    <div class="flash-wrap">
      <div class="flash-card" id="fCard">
        <div class="flash-face">
          <div class="flash-label">${esc(card.label)}</div>
          <div class="flash-main">${esc(card.front)}</div>
          <div style="margin-top:16px;font-size:12px;color:var(--text-muted)">Нажми, чтобы увидеть ответ</div>
        </div>
        <div class="flash-face flash-back">
          <div class="flash-label">Ключевой ответ</div>
          <div class="flash-main">${esc(card.back)}</div>
        </div>
      </div>
    </div>
    <div class="btn-row" style="justify-content:center;margin-top:12px">
      <button class="btn" id="fPrev">← Назад</button>
      <button class="btn btn-primary" id="fNext">Дальше →</button>
      <button class="btn" id="fShuf">🔀 Перемешать</button>
    </div>
  `;
  main.querySelector("#fCard").addEventListener("click", (e) => e.currentTarget.classList.toggle("flipped"));
  main.querySelector("#fPrev").addEventListener("click", () => { flashIdx = (flashIdx - 1 + flashList.length) % flashList.length; renderFlashcards(main); });
  main.querySelector("#fNext").addEventListener("click", () => { flashIdx = (flashIdx + 1) % flashList.length; renderFlashcards(main); });
  main.querySelector("#fShuf").addEventListener("click", () => { flashList = shuffle(flashList); flashIdx = 0; renderFlashcards(main); });
}
function buildFlashList() {
  flashList = [];
  window.EXAM_DATA.forEach(d => {
    flashList.push({ label: `Вопрос №${d.id}`, front: QUESTION_TITLES[d.id], back: d.short || (d.oralPlan || []).join(" • ") });
  });
  COMPARE_ROWS.forEach(([k, v]) => flashList.push({ label: "Не перепутай!", front: `В чём разница: ${k}?`, back: v }));
  flashList = shuffle(flashList);
}

/* ---------- MISTAKES ---------- */
function renderMistakes(main) {
  const entries = state.mistakes.map(m => dataMap[m.qId]?.quiz[m.idx] ? { qId: m.qId, idx: m.idx, item: dataMap[m.qId].quiz[m.idx] } : null).filter(Boolean);
  if (!entries.length) {
    main.innerHTML = `<div class="hero"><h1>✓ Банк ошибок пуст</h1><p>Любой вопрос теста, на который ты ответишь неверно, автоматически попадёт сюда для отработки. Верные ответы удаляют его отсюда.</p></div>`;
    return;
  }
  renderQuizPanel(main, entries, `Работа над ошибками (${entries.length})`, null, true);
}

/* ---------- COMPARE TABLE ---------- */
function renderCompare(main) {
  main.innerHTML = `
    <div class="hero">
      <h1>⚖️ Различия, которые важно не перепутать</h1>
      <p>Шпаргалка по главным экзаменационным ловушкам курса (на основе конспекта и лекций).</p>
    </div>
    <div class="card table-wrap">
      <table class="data-table">
        <thead><tr><th style="width:32%">Понятия</th><th>Главное различие</th></tr></thead>
        <tbody>${COMPARE_ROWS.map(([a, b]) => `<tr><td><strong>${esc(a)}</strong></td><td>${esc(b)}</td></tr>`).join("")}</tbody>
      </table>
    </div>
  `;
}

document.addEventListener("DOMContentLoaded", init);