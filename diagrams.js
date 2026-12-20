(function () {
  // Автономные стили и маркеры стрелок — работают независимо от styles.css (светлая и тёмная тема)
  if (!document.getElementById("dg-auto-styles")) {
    const style = document.createElement("style");
    style.id = "dg-auto-styles";
    style.textContent = `
      .dg-svg { width: 100%; max-width: 840px; height: auto; display: block; margin: 0 auto; font-family: system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif; }
      .dg-box   { fill: #f8fafc; stroke: #94a3b8; stroke-width: 1.6; }
      .dg-side  { fill: #e2e8f0; stroke: #94a3b8; stroke-width: 1.5; }
      .dg-lane  { fill: #f8fafc; stroke: #cbd5e1; stroke-width: 1.5; }
      .dg-acc   { fill: #dbeafe; stroke: #2563eb; stroke-width: 1.8; }
      .dg-teal  { fill: #ccfbf1; stroke: #0d9488; stroke-width: 1.8; }
      .dg-amb   { fill: #fef3c7; stroke: #d97706; stroke-width: 1.8; }
      .dg-red   { fill: #fee2e2; stroke: #dc2626; stroke-width: 1.8; }
      .dg-line  { stroke: #334155; stroke-width: 1.7; fill: none; }
      .dg-dash  { stroke: #475569; stroke-width: 1.5; stroke-dasharray: 6 4; fill: none; }
      .dg-lacc  { stroke: #2563eb; stroke-width: 2; fill: none; }
      .dg-lgrn  { stroke: #0d9488; stroke-width: 2; fill: none; }
      .dg-lred  { stroke: #dc2626; stroke-width: 2; fill: none; }
      .dg-t     { fill: #0f172a; font-size: 12px; }
      .dg-tb    { fill: #0f172a; font-size: 12.5px; font-weight: 700; }
      .dg-tm    { fill: #475569; font-size: 10.8px; }
      .dg-ta    { fill: #1d4ed8; font-size: 11.8px; font-weight: 700; }
      .dg-tt    { fill: #0f766e; font-size: 11.8px; font-weight: 700; }
      .dg-tr    { fill: #b91c1c; font-size: 10.8px; font-weight: 700; }
      .dg-dot   { fill: #0f172a; }
      .dg-bar   { fill: #1e293b; }
      .dg-tri   { fill: #ffffff; stroke: #334155; stroke-width: 1.7; }
      .dg-dia-o { fill: #ffffff; stroke: #334155; stroke-width: 1.7; }
      .dg-dia-f { fill: #334155; stroke: #334155; stroke-width: 1.2; }
      .dg-mk    { fill: #334155; }
      .dg-mk-o  { fill: none; stroke: #334155; stroke-width: 1.7; }
      .dg-mk-a  { fill: #2563eb; }
      .dg-mk-g  { fill: #0d9488; }
      .dg-mk-r  { fill: #dc2626; }
      .dg-pill  { fill: #ffffff; stroke: none; opacity: 0.92; }

      [data-theme="dark"] .dg-box   { fill: #18233b; stroke: #475569; }
      [data-theme="dark"] .dg-side  { fill: #24324d; stroke: #475569; }
      [data-theme="dark"] .dg-lane  { fill: #131c31; stroke: #334155; }
      [data-theme="dark"] .dg-acc   { fill: #1e3a5f; stroke: #60a5fa; }
      [data-theme="dark"] .dg-teal  { fill: #134e4a; stroke: #2dd4bf; }
      [data-theme="dark"] .dg-amb   { fill: #451a03; stroke: #fbbf24; }
      [data-theme="dark"] .dg-red   { fill: #450a0a; stroke: #f87171; }
      [data-theme="dark"] .dg-line  { stroke: #cbd5e1; }
      [data-theme="dark"] .dg-dash  { stroke: #94a3b8; }
      [data-theme="dark"] .dg-lacc  { stroke: #60a5fa; }
      [data-theme="dark"] .dg-lgrn  { stroke: #2dd4bf; }
      [data-theme="dark"] .dg-lred  { stroke: #f87171; }
      [data-theme="dark"] .dg-t,
      [data-theme="dark"] .dg-tb    { fill: #e2e8f0; }
      [data-theme="dark"] .dg-tm    { fill: #94a3b8; }
      [data-theme="dark"] .dg-ta    { fill: #93c5fd; }
      [data-theme="dark"] .dg-tt    { fill: #5eead4; }
      [data-theme="dark"] .dg-tr    { fill: #fca5a5; }
      [data-theme="dark"] .dg-dot   { fill: #e2e8f0; }
      [data-theme="dark"] .dg-bar   { fill: #e2e8f0; }
      [data-theme="dark"] .dg-tri,
      [data-theme="dark"] .dg-dia-o { fill: #0f172a; stroke: #cbd5e1; }
      [data-theme="dark"] .dg-dia-f { fill: #cbd5e1; stroke: #cbd5e1; }
      [data-theme="dark"] .dg-mk    { fill: #cbd5e1; }
      [data-theme="dark"] .dg-mk-o  { stroke: #cbd5e1; }
      [data-theme="dark"] .dg-mk-a  { fill: #60a5fa; }
      [data-theme="dark"] .dg-mk-g  { fill: #2dd4bf; }
      [data-theme="dark"] .dg-mk-r  { fill: #f87171; }
      [data-theme="dark"] .dg-pill  { fill: #131c31; opacity: 0.9; }
    `;
    document.head.appendChild(style);
  }

  // Собственные SVG-маркеры с уникальными ID dg-* (работают во всех браузерах)
  if (!document.getElementById("dg-svg-defs")) {
    const host = document.createElement("div");
    host.id = "dg-svg-defs";
    host.style.cssText = "position:absolute;width:0;height:0;overflow:hidden;pointer-events:none;";
    host.innerHTML = `<svg width="0" height="0" aria-hidden="true"><defs>
      <marker id="dg-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0,1 L9,5 L0,9 z" class="dg-mk"/>
      </marker>
      <marker id="dg-arr-o" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
        <path d="M1,1 L9,5 L1,9" class="dg-mk-o"/>
      </marker>
      <marker id="dg-arr-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0,1 L9,5 L0,9 z" class="dg-mk-a"/>
      </marker>
      <marker id="dg-arr-g" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0,1 L9,5 L0,9 z" class="dg-mk-g"/>
      </marker>
      <marker id="dg-arr-r" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0,1 L9,5 L0,9 z" class="dg-mk-r"/>
      </marker>
    </defs></svg>`;
    document.body ? document.body.appendChild(host) : document.addEventListener("DOMContentLoaded", () => document.body.appendChild(host));
  }
})();

window.DIAGRAMS = {
  "case-paradigm": {
    title: "Парадигма CASE-подхода и системная модель CASE-средства",
    caption: "Уровни CASE-технологии (Тема 1): от методологии к инструменту. Справа — состав системной модели S = {Ind, P, Atr, Inp, Out, Str}.",
    svg: `<svg class="dg-svg" viewBox="0 0 820 222">
      <rect x="20" y="34" width="128" height="62" rx="10" class="dg-acc"/>
      <text x="84" y="61" text-anchor="middle" class="dg-tb">Методология</text>
      <text x="84" y="79" text-anchor="middle" class="dg-tm">шаги и правила</text>
      <line x1="148" y1="65" x2="176" y2="65" class="dg-line" marker-end="url(#dg-arr)"/>

      <rect x="180" y="34" width="120" height="62" rx="10" class="dg-box"/>
      <text x="240" y="61" text-anchor="middle" class="dg-tb">Метод</text>
      <text x="240" y="79" text-anchor="middle" class="dg-tm">процедура</text>
      <line x1="300" y1="65" x2="328" y2="65" class="dg-line" marker-end="url(#dg-arr)"/>

      <rect x="332" y="34" width="120" height="62" rx="10" class="dg-box"/>
      <text x="392" y="61" text-anchor="middle" class="dg-tb">Нотация</text>
      <text x="392" y="79" text-anchor="middle" class="dg-tm">язык (напр. UML)</text>
      <line x1="452" y1="65" x2="480" y2="65" class="dg-line" marker-end="url(#dg-arr)"/>

      <rect x="484" y="34" width="126" height="62" rx="10" class="dg-teal"/>
      <text x="547" y="61" text-anchor="middle" class="dg-tb">Средство</text>
      <text x="547" y="79" text-anchor="middle" class="dg-tm">инструментарий</text>

      <rect x="20" y="128" width="590" height="68" rx="10" class="dg-amb"/>
      <text x="315" y="151" text-anchor="middle" class="dg-tb">Иерархия понятий (Вопрос 45)</text>
      <text x="315" y="174" text-anchor="middle" class="dg-t">CASE-средство ⊂ CASE-система ⊂ CASE-технология ⊂ CASE-индустрия</text>

      <rect x="632" y="20" width="170" height="176" rx="12" class="dg-box"/>
      <text x="717" y="42" text-anchor="middle" class="dg-ta">Системная модель</text>
      <text x="646" y="66" class="dg-t"><tspan font-weight="700">Ind</tspan> — обознач. и имя</text>
      <text x="646" y="88" class="dg-t"><tspan font-weight="700">P</tspan> — цели системы</text>
      <text x="646" y="110" class="dg-t"><tspan font-weight="700">Atr</tspan> — общесистемные</text>
      <text x="646" y="132" class="dg-t"><tspan font-weight="700">Inp</tspan> — входы (активные)</text>
      <text x="646" y="154" class="dg-t"><tspan font-weight="700">Out</tspan> — выходы</text>
      <text x="646" y="176" class="dg-t"><tspan font-weight="700">Str</tspan> = {E, R} — структура</text>
    </svg>`
  },

  "case-criteria": {
    title: "Четыре группы критериев развития CASE-средств",
    caption: "Весовые коэффициенты модулей в формуле Kтв: стандартные (1.0), унифицированные (0.8), адаптированные (0.5), нестандартные (0.05).",
    svg: `<svg class="dg-svg" viewBox="0 0 820 228">
      <rect x="18" y="18" width="186" height="108" rx="10" class="dg-acc"/>
      <text x="111" y="40" text-anchor="middle" class="dg-tb">Функциональные</text>
      <text x="30" y="63" class="dg-tm">• Скорость: Kнп, Kип</text>
      <text x="30" y="81" class="dg-tm">• Эффективность: Kиэ ∈ [0,1]</text>
      <text x="30" y="99" class="dg-tm">• Автоматизация: Ka ∈ [0,1]</text>
      <text x="30" y="116" class="dg-tm">• Непрерывность: Kн</text>

      <rect x="218" y="18" width="186" height="108" rx="10" class="dg-teal"/>
      <text x="311" y="40" text-anchor="middle" class="dg-tb">Технологические</text>
      <text x="230" y="65" class="dg-tm">• Трудоёмкость: Kтн, Kти</text>
      <text x="230" y="83" class="dg-tm">  (монотонно убывает)</text>
      <text x="230" y="101" class="dg-tm">• Возможности: Kтв ∈ [0,1]</text>
      <text x="230" y="118" class="dg-tm">  (новая техн.: Ан → 0)</text>

      <rect x="418" y="18" width="186" height="108" rx="10" class="dg-amb"/>
      <text x="511" y="40" text-anchor="middle" class="dg-tb">Экономический</text>
      <text x="430" y="65" class="dg-tm">• Kэ = Дс + Эк − (Дк + Ке)·Ен</text>
      <text x="430" y="85" class="dg-tm">• Может быть &lt; 0 и &gt; 0</text>
      <text x="430" y="105" class="dg-tm">• Имеет тенденцию к росту</text>

      <rect x="618" y="18" width="184" height="108" rx="10" class="dg-box"/>
      <text x="710" y="40" text-anchor="middle" class="dg-tb">Эргономичность</text>
      <text x="630" y="65" class="dg-tm">• Эфф. реальная / макс.</text>
      <text x="630" y="85" class="dg-tm">• Функция времени → 1</text>
      <text x="630" y="105" class="dg-tm">• «КПД человека в системе»</text>

      <rect x="18" y="146" width="784" height="64" rx="10" class="dg-box"/>
      <text x="410" y="168" text-anchor="middle" class="dg-ta">Весовые коэффициенты модулей в формуле Kтв</text>
      <rect x="46" y="180" width="168" height="22" rx="6" class="dg-acc"/>
      <text x="130" y="195" text-anchor="middle" class="dg-t">Стандартные Kc = 1.0</text>
      <rect x="230" y="180" width="176" height="22" rx="6" class="dg-teal"/>
      <text x="318" y="195" text-anchor="middle" class="dg-t">Унифициров. Kу = 0.8</text>
      <rect x="422" y="180" width="172" height="22" rx="6" class="dg-amb"/>
      <text x="508" y="195" text-anchor="middle" class="dg-t">Адаптиров. Kа = 0.5</text>
      <rect x="610" y="180" width="168" height="22" rx="6" class="dg-red"/>
      <text x="694" y="195" text-anchor="middle" class="dg-t">Нестандарт. Kн = 0.05</text>
    </svg>`
  },

  "two-triangles": {
    title: "Два треугольника программного проекта (не смешивать!)",
    caption: "Слева — масштаб проекта (Вопрос 3). Справа — треугольник успеха разработки (Вопрос 4).",
    svg: `<svg class="dg-svg" viewBox="0 0 820 268">
      <text x="205" y="26" text-anchor="middle" class="dg-ta">МАСШТАБ ПРОЕКТА (Вопрос 3)</text>
      <polygon points="205,60 75,222 335,222" class="dg-acc"/>
      <text x="205" y="49" text-anchor="middle" class="dg-tb">ЦЕЛЬ (содержание)</text>
      <text x="75" y="246" text-anchor="middle" class="dg-tb">ВРЕМЯ</text>
      <text x="335" y="246" text-anchor="middle" class="dg-tb">ДЕНЬГИ / РЕСУРСЫ</text>
      <text x="205" y="158" text-anchor="middle" class="dg-t">Трёхмерное</text>
      <text x="205" y="176" text-anchor="middle" class="dg-t">пространство</text>
      <text x="205" y="194" text-anchor="middle" class="dg-tm">ограничений</text>

      <line x1="410" y1="22" x2="410" y2="250" class="dg-dash"/>

      <text x="615" y="26" text-anchor="middle" class="dg-tt">ТРЕУГОЛЬНИК УСПЕХА (Вопрос 4)</text>
      <polygon points="615,60 485,222 745,222" class="dg-teal"/>
      <text x="615" y="49" text-anchor="middle" class="dg-tb">НОТАЦИЯ (UML)</text>
      <text x="485" y="246" text-anchor="middle" class="dg-tb">ПРОЦЕСС (UP / RUP)</text>
      <text x="742" y="246" text-anchor="middle" class="dg-tb">ИНСТРУМЕНТ (CASE)</text>
      <text x="615" y="158" text-anchor="middle" class="dg-t">Равнозначные</text>
      <text x="615" y="176" text-anchor="middle" class="dg-t">составляющие</text>
      <text x="615" y="194" text-anchor="middle" class="dg-tm">успеха разработки</text>
    </svg>`
  },

  "methodologies": {
    title: "Выбор методологии: размер задачи, команда и тип проекта",
    caption: "Лёгкие методы оптимальны для малых команд и доступного заказчика; RUP масштабируется; тяжёлые методы — для крупных и критичных проектов.",
    svg: `<svg class="dg-svg" viewBox="0 0 820 226">
      <line x1="50" y1="186" x2="782" y2="186" class="dg-line" marker-end="url(#dg-arr)"/>
      <text x="415" y="210" text-anchor="middle" class="dg-tm">Масштаб проекта, число разработчиков, распределённость и формальные требования →</text>

      <rect x="64" y="34" width="222" height="134" rx="12" class="dg-teal"/>
      <text x="175" y="59" text-anchor="middle" class="dg-tb">ЛЁГКИЕ</text>
      <text x="175" y="77" text-anchor="middle" class="dg-tm">SCRUM, XP, ICONIX, Crystal Clear</text>
      <text x="80" y="102" class="dg-t">• Малая команда, минимум док.</text>
      <text x="80" y="122" class="dg-t">• Итерационный ЖЦ, скорость</text>
      <text x="80" y="142" class="dg-t">• Лучше: постоянный заказчик</text>

      <rect x="304" y="34" width="222" height="134" rx="12" class="dg-acc"/>
      <text x="415" y="59" text-anchor="middle" class="dg-tb">СРЕДНИЕ (универсальные)</text>
      <text x="415" y="77" text-anchor="middle" class="dg-tm">RUP (Rational Unified Process)</text>
      <text x="320" y="102" class="dg-t">• Масштабируемость</text>
      <text x="320" y="122" class="dg-t">• Настраиваемые артефакты</text>
      <text x="320" y="142" class="dg-t">• Подходят: аутсорсинг, заказ</text>

      <rect x="544" y="34" width="226" height="134" rx="12" class="dg-amb"/>
      <text x="657" y="59" text-anchor="middle" class="dg-tb">ТЯЖЁЛЫЕ</text>
      <text x="657" y="77" text-anchor="middle" class="dg-tm">ISO 9001, CMM, SPICE</text>
      <text x="560" y="102" class="dg-t">• Полная регламентация</text>
      <text x="560" y="122" class="dg-t">• Нетерпимы к изменениям</text>
      <text x="560" y="142" class="dg-t">• Крупный заказ, тираж, риски</text>
    </svg>`
  },

  "up-principles": {
    title: "Три принципа Унифицированного процесса (UP)",
    caption: "Каждая итерация (2–6 недель) проходит полный мини-цикл от требований до интеграции и выдаёт работающее приращение системы.",
    svg: `<svg class="dg-svg" viewBox="0 0 820 220">
      <rect x="24" y="24" width="230" height="96" rx="12" class="dg-acc"/>
      <text x="139" y="48" text-anchor="middle" class="dg-tb">1. Итерационный</text>
      <text x="139" y="65" text-anchor="middle" class="dg-tb">и инкрементный</text>
      <text x="139" y="88" text-anchor="middle" class="dg-tm">мини-проекты по 2–6 недель,</text>
      <text x="139" y="104" text-anchor="middle" class="dg-tm">система наращивается шагами</text>

      <rect x="295" y="24" width="230" height="96" rx="12" class="dg-teal"/>
      <text x="410" y="48" text-anchor="middle" class="dg-tb">2. Управление</text>
      <text x="410" y="65" text-anchor="middle" class="dg-tb">вариантами использования</text>
      <text x="410" y="88" text-anchor="middle" class="dg-tm">Use Case задают функции</text>
      <text x="410" y="104" text-anchor="middle" class="dg-tm">и направляют все модели</text>

      <rect x="566" y="24" width="230" height="96" rx="12" class="dg-amb"/>
      <text x="681" y="48" text-anchor="middle" class="dg-tb">3. На базе</text>
      <text x="681" y="65" text-anchor="middle" class="dg-tb">архитектуры ПО</text>
      <text x="681" y="88" text-anchor="middle" class="dg-tm">развивается совместно</text>
      <text x="681" y="104" text-anchor="middle" class="dg-tm">с вариантами использования</text>

      <line x1="254" y1="72" x2="293" y2="72" class="dg-line" marker-end="url(#dg-arr)"/>
      <line x1="525" y1="72" x2="564" y2="72" class="dg-line" marker-end="url(#dg-arr)"/>

      <rect x="24" y="144" width="772" height="58" rx="10" class="dg-box"/>
      <text x="108" y="177" text-anchor="middle" class="dg-tb">Внутри итерации:</text>
      <rect x="192" y="156" width="102" height="34" rx="7" class="dg-acc"/>
      <text x="243" y="177" text-anchor="middle" class="dg-t">Требования</text>
      <line x1="294" y1="173" x2="314" y2="173" class="dg-line" marker-end="url(#dg-arr)"/>
      <rect x="316" y="156" width="112" height="34" rx="7" class="dg-side"/>
      <text x="372" y="177" text-anchor="middle" class="dg-t">Проектирование</text>
      <line x1="428" y1="173" x2="448" y2="173" class="dg-line" marker-end="url(#dg-arr)"/>
      <rect x="450" y="156" width="96" height="34" rx="7" class="dg-side"/>
      <text x="498" y="177" text-anchor="middle" class="dg-t">Реализация</text>
      <line x1="546" y1="173" x2="566" y2="173" class="dg-line" marker-end="url(#dg-arr)"/>
      <rect x="568" y="156" width="104" height="34" rx="7" class="dg-side"/>
      <text x="620" y="177" text-anchor="middle" class="dg-t">Тестирование</text>
      <line x1="672" y1="173" x2="690" y2="173" class="dg-line" marker-end="url(#dg-arr)"/>
      <rect x="692" y="156" width="90" height="34" rx="7" class="dg-teal"/>
      <text x="737" y="177" text-anchor="middle" class="dg-t">Интеграция</text>
    </svg>`
  },

  "uml-taxonomy": {
    title: "UML: статическая структура, динамическое поведение и история",
    caption: "UML — это нотация (язык моделирования), а не методология процесса. Авторы: Г. Буч, Дж. Рамбо, И. Якобсон.",
    svg: `<svg class="dg-svg" viewBox="0 0 820 248">
      <rect x="20" y="16" width="375" height="142" rx="12" class="dg-acc"/>
      <text x="207" y="42" text-anchor="middle" class="dg-tb">СТАТИЧЕСКАЯ МОДЕЛЬ (структура)</text>
      <rect x="38" y="58" width="106" height="78" rx="9" class="dg-box"/>
      <text x="91" y="88" text-anchor="middle" class="dg-tb">Class</text>
      <text x="91" y="108" text-anchor="middle" class="dg-tm">классы и связи</text>
      <rect x="155" y="58" width="106" height="78" rx="9" class="dg-box"/>
      <text x="208" y="88" text-anchor="middle" class="dg-tb">Component</text>
      <text x="208" y="108" text-anchor="middle" class="dg-tm">модули/файлы</text>
      <rect x="272" y="58" width="106" height="78" rx="9" class="dg-box"/>
      <text x="325" y="88" text-anchor="middle" class="dg-tb">Deployment</text>
      <text x="325" y="108" text-anchor="middle" class="dg-tm">узлы и сеть</text>

      <rect x="425" y="16" width="375" height="142" rx="12" class="dg-teal"/>
      <text x="612" y="42" text-anchor="middle" class="dg-tb">ДИНАМИЧЕСКАЯ МОДЕЛЬ (поведение)</text>
      <rect x="444" y="56" width="160" height="40" rx="8" class="dg-box"/>
      <text x="524" y="80" text-anchor="middle" class="dg-t"><tspan font-weight="700">Use Case</tspan> — функции</text>
      <rect x="618" y="56" width="162" height="40" rx="8" class="dg-box"/>
      <text x="699" y="80" text-anchor="middle" class="dg-t"><tspan font-weight="700">Statechart</tspan> — состояния</text>
      <rect x="444" y="106" width="160" height="40" rx="8" class="dg-box"/>
      <text x="524" y="130" text-anchor="middle" class="dg-t"><tspan font-weight="700">Activity</tspan> — поток работ</text>
      <rect x="618" y="106" width="162" height="40" rx="8" class="dg-box"/>
      <text x="699" y="130" text-anchor="middle" class="dg-t"><tspan font-weight="700">Seq / Collab</tspan> — сообщения</text>

      <line x1="40" y1="204" x2="780" y2="204" class="dg-line" marker-end="url(#dg-arr)"/>
      <circle cx="95" cy="204" r="6" class="dg-mk-a"/><text x="95" y="189" text-anchor="middle" class="dg-ta">1994</text><text x="95" y="229" text-anchor="middle" class="dg-tm">Начало работ</text>
      <circle cx="245" cy="204" r="6" class="dg-mk-a"/><text x="245" y="189" text-anchor="middle" class="dg-ta">1995</text><text x="245" y="229" text-anchor="middle" class="dg-tm">1-я специф.</text>
      <circle cx="400" cy="204" r="6" class="dg-mk-g"/><text x="400" y="189" text-anchor="middle" class="dg-tt">1997</text><text x="400" y="229" text-anchor="middle" class="dg-tm">OMG UML 1.1</text>
      <circle cx="560" cy="204" r="6" class="dg-mk-g"/><text x="560" y="189" text-anchor="middle" class="dg-tt">2000</text><text x="560" y="229" text-anchor="middle" class="dg-tm">UML 1.4 (действия)</text>
      <circle cx="715" cy="204" r="6" fill="#d97706"/><text x="715" y="189" text-anchor="middle" class="dg-tb">2005</text><text x="715" y="229" text-anchor="middle" class="dg-tm">UML 2.0</text>
    </svg>`
  },

  "requirements": {
    title: "Классификация требований: две независимые оси",
    caption: "Уровень детализации (первичные/детальные) и тип требования (функциональные/нефункциональные) задаются независимо.",
    svg: `<svg class="dg-svg" viewBox="0 0 820 226">
      <rect x="190" y="14" width="300" height="34" rx="8" class="dg-acc"/>
      <text x="340" y="36" text-anchor="middle" class="dg-tb">Функциональные (ЧТО делает)</text>
      <rect x="504" y="14" width="300" height="34" rx="8" class="dg-teal"/>
      <text x="654" y="36" text-anchor="middle" class="dg-tb">Нефункциональные (КАК работает)</text>

      <rect x="16" y="58" width="160" height="72" rx="8" class="dg-side"/>
      <text x="96" y="88" text-anchor="middle" class="dg-tb">Первичные</text>
      <text x="96" y="106" text-anchor="middle" class="dg-tm">верхний уровень</text>
      <rect x="190" y="58" width="300" height="72" rx="8" class="dg-box"/>
      <text x="340" y="89" text-anchor="middle" class="dg-t">«Покупатель должен оформлять</text>
      <text x="340" y="107" text-anchor="middle" class="dg-t">заказ в интернет-магазине»</text>
      <rect x="504" y="58" width="300" height="72" rx="8" class="dg-box"/>
      <text x="654" y="89" text-anchor="middle" class="dg-t">«Система должна быстро работать</text>
      <text x="654" y="107" text-anchor="middle" class="dg-t">и быть удобной на смартфонах»</text>

      <rect x="16" y="140" width="160" height="72" rx="8" class="dg-amb"/>
      <text x="96" y="170" text-anchor="middle" class="dg-tb">Детальные</text>
      <text x="96" y="188" text-anchor="middle" class="dg-tm">проверяемые</text>
      <rect x="190" y="140" width="300" height="72" rx="8" class="dg-box"/>
      <text x="340" y="170" text-anchor="middle" class="dg-t">«Проверить остаток; если товара нет,</text>
      <text x="340" y="188" text-anchor="middle" class="dg-t">вывести ошибку и сохранить корзину»</text>
      <rect x="504" y="140" width="300" height="72" rx="8" class="dg-box"/>
      <text x="654" y="170" text-anchor="middle" class="dg-t">«При 100 польз. ≥ 95% запросов</text>
      <text x="654" y="188" text-anchor="middle" class="dg-t">поиска выполняются ≤ 2 сек.»</text>
    </svg>`
  },

  "use-case": {
    title: "Диаграмма Use Case (интернет-магазин книг)",
    caption: "Акторы находятся вне границы системы. Показаны обобщение (Покупатель → Пользователь), ассоциации и расширение «extend».",
    svg: `<svg class="dg-svg" viewBox="0 0 820 290">
      <rect x="164" y="16" width="504" height="258" rx="14" class="dg-box"/>
      <text x="416" y="40" text-anchor="middle" class="dg-ta">Граница системы: Виртуальный книжный магазин</text>

      <!-- Actor: Пользователь -->
      <circle cx="70" cy="64" r="12" class="dg-tri"/>
      <path d="M70,76 L70,104 M52,86 L88,86 M70,104 L55,123 M70,104 L85,123" class="dg-line"/>
      <text x="70" y="140" text-anchor="middle" class="dg-tb">Пользователь</text>

      <!-- Actor: Покупатель -->
      <circle cx="70" cy="196" r="12" class="dg-tri"/>
      <path d="M70,208 L70,236 M52,218 L88,218 M70,236 L55,255 M70,236 L85,255" class="dg-line"/>
      <text x="70" y="272" text-anchor="middle" class="dg-tb">Покупатель</text>

      <!-- Generalization Покупатель -> Пользователь -->
      <line x1="70" y1="181" x2="70" y2="156" class="dg-line"/>
      <polygon points="70,146 62,158 78,158" class="dg-tri"/>

      <!-- Actor: Администратор -->
      <circle cx="750" cy="196" r="12" class="dg-tri"/>
      <path d="M750,208 L750,236 M732,218 L768,218 M750,236 L735,255 M750,236 L765,255" class="dg-line"/>
      <text x="750" y="272" text-anchor="middle" class="dg-tb">Администратор</text>

      <!-- Use Cases -->
      <ellipse cx="276" cy="84" rx="92" ry="24" class="dg-acc"/>
      <text x="276" y="88" text-anchor="middle" class="dg-t">Регистрироваться</text>

      <ellipse cx="276" cy="152" rx="92" ry="24" class="dg-acc"/>
      <text x="276" y="156" text-anchor="middle" class="dg-t">Просмотр каталога</text>

      <ellipse cx="556" cy="152" rx="90" ry="24" class="dg-teal"/>
      <text x="556" y="156" text-anchor="middle" class="dg-t">Оформить заказ</text>

      <ellipse cx="276" cy="224" rx="92" ry="24" class="dg-acc"/>
      <text x="276" y="228" text-anchor="middle" class="dg-t">Просмотр заказов</text>

      <ellipse cx="556" cy="224" rx="90" ry="24" class="dg-amb"/>
      <text x="556" y="228" text-anchor="middle" class="dg-t">Изменить статус</text>

      <!-- Associations -->
      <line x1="92" y1="84" x2="182" y2="84" class="dg-line" marker-end="url(#dg-arr-o)"/>
      <line x1="92" y1="96" x2="184" y2="148" class="dg-line" marker-end="url(#dg-arr-o)"/>
      <line x1="92" y1="220" x2="182" y2="224" class="dg-line" marker-end="url(#dg-arr-o)"/>
      <line x1="728" y1="220" x2="648" y2="224" class="dg-line" marker-end="url(#dg-arr-o)"/>

      <!-- «extend» arrows -->
      <line x1="466" y1="152" x2="370" y2="152" class="dg-dash" marker-end="url(#dg-arr-o)"/>
      <rect x="387" y="130" width="60" height="15" rx="3" class="dg-pill"/>
      <text x="417" y="142" text-anchor="middle" class="dg-tm">«extend»</text>

      <line x1="466" y1="224" x2="370" y2="224" class="dg-dash" marker-end="url(#dg-arr-o)"/>
      <rect x="387" y="202" width="60" height="15" rx="3" class="dg-pill"/>
      <text x="417" y="214" text-anchor="middle" class="dg-tm">«extend»</text>
    </svg>`
  },

  "deployment": {
    title: "Диаграмма Deployment (распределённая Web-система)",
    caption: "Физические узлы (Processor / Node), периферия без ЦП (Device), процессы (исполняемые файлы) и каналы связи.",
    svg: `<svg class="dg-svg" viewBox="0 0 820 264">
      <!-- PC Клиента -->
      <path d="M28,96 L42,82 L178,82 L164,96 Z" class="dg-side"/>
      <rect x="28" y="96" width="136" height="80" class="dg-acc"/>
      <path d="M164,96 L178,82 L178,162 L164,176 Z" class="dg-side"/>
      <text x="96" y="124" text-anchor="middle" class="dg-tb">Клиентская станция</text>
      <text x="96" y="143" text-anchor="middle" class="dg-tm">«Desktop»</text>
      <text x="96" y="160" text-anchor="middle" class="dg-t">OrderClient.exe</text>

      <!-- Cloud Internet -->
      <rect x="212" y="108" width="102" height="52" rx="25" class="dg-box"/>
      <text x="263" y="138" text-anchor="middle" class="dg-tb">Internet</text>

      <!-- Сервер IIS -->
      <path d="M352,78 L366,64 L518,64 L504,78 Z" class="dg-side"/>
      <rect x="352" y="78" width="152" height="104" class="dg-teal"/>
      <path d="M504,78 L518,64 L518,168 L504,182 Z" class="dg-side"/>
      <text x="428" y="108" text-anchor="middle" class="dg-tb">Сервер приложений</text>
      <text x="428" y="127" text-anchor="middle" class="dg-tm">«Processor / Tower»</text>
      <text x="428" y="147" text-anchor="middle" class="dg-t">IIS / OrderServer.exe</text>
      <text x="428" y="165" text-anchor="middle" class="dg-tm">(.NET Framework)</text>

      <!-- Сервер БД -->
      <path d="M614,34 L628,20 L784,20 L770,34 Z" class="dg-side"/>
      <rect x="614" y="34" width="156" height="86" class="dg-amb"/>
      <path d="M770,34 L784,20 L784,106 L770,120 Z" class="dg-side"/>
      <text x="692" y="66" text-anchor="middle" class="dg-tb">Сервер БД</text>
      <text x="692" y="86" text-anchor="middle" class="dg-tm">MS SQL / Oracle</text>
      <text x="692" y="104" text-anchor="middle" class="dg-t">OrdersDB</text>

      <!-- Принтер -->
      <rect x="614" y="158" width="170" height="66" rx="10" class="dg-box"/>
      <text x="699" y="187" text-anchor="middle" class="dg-tb">Принтер</text>
      <text x="699" y="207" text-anchor="middle" class="dg-tm">«Device» (без ЦП)</text>

      <!-- Connections -->
      <line x1="178" y1="134" x2="212" y2="134" class="dg-line"/>
      <line x1="314" y1="134" x2="352" y2="134" class="dg-line"/>
      <text x="333" y="123" text-anchor="middle" class="dg-tm">HTTPS</text>

      <line x1="518" y1="106" x2="614" y2="78" class="dg-line"/>
      <text x="564" y="80" text-anchor="middle" class="dg-tm">SQL / TCP</text>

      <line x1="518" y1="150" x2="614" y2="190" class="dg-line"/>
      <text x="566" y="184" text-anchor="middle" class="dg-tm">LAN / печать</text>

      <text x="410" y="248" text-anchor="middle" class="dg-tm">Component — ПО и зависимости между модулями; Deployment — железо, сеть и размещение процессов.</text>
    </svg>`
  },

  "statechart": {
    title: "Диаграмма Statechart (состояния объекта и переходы)",
    caption: "Состояние — устойчивая ситуация, do/ — внутреннее действие класса, [условие] — Guard Condition, End State — только входящие стрелки.",
    svg: `<svg class="dg-svg" viewBox="0 0 820 245">
      <!-- Start -->
      <circle cx="44" cy="88" r="12" class="dg-dot"/>
      <line x1="56" y1="88" x2="94" y2="88" class="dg-line" marker-end="url(#dg-arr)"/>

      <!-- Создан -->
      <rect x="96" y="50" width="144" height="76" rx="14" class="dg-acc"/>
      <text x="168" y="77" text-anchor="middle" class="dg-tb">Создан</text>
      <line x1="96" y1="88" x2="240" y2="88" class="dg-line"/>
      <text x="168" y="109" text-anchor="middle" class="dg-tm">do/ создать 2 экз.</text>

      <!-- Transition 1 -->
      <line x1="240" y1="88" x2="342" y2="88" class="dg-line" marker-end="url(#dg-arr)"/>
      <text x="292" y="77" text-anchor="middle" class="dg-tm">выставлен счёт</text>

      <!-- Ожидает оплаты -->
      <rect x="344" y="50" width="146" height="76" rx="14" class="dg-amb"/>
      <text x="417" y="80" text-anchor="middle" class="dg-tb">Ожидает оплаты</text>
      <text x="417" y="102" text-anchor="middle" class="dg-tm">таймер ожидания</text>

      <!-- Transition 2 -->
      <line x1="490" y1="88" x2="590" y2="88" class="dg-line" marker-end="url(#dg-arr)"/>
      <text x="540" y="77" text-anchor="middle" class="dg-tm">оплата получена</text>

      <!-- Оплачен -->
      <rect x="592" y="50" width="128" height="76" rx="14" class="dg-teal"/>
      <text x="656" y="82" text-anchor="middle" class="dg-tb">Оплачен</text>
      <text x="656" y="102" text-anchor="middle" class="dg-tm">к отгрузке</text>

      <!-- End 1 -->
      <line x1="720" y1="88" x2="754" y2="88" class="dg-line" marker-end="url(#dg-arr)"/>
      <circle cx="772" cy="88" r="15" class="dg-tri"/>
      <circle cx="772" cy="88" r="9" class="dg-dot"/>
      <text x="772" y="122" text-anchor="middle" class="dg-tm">End State</text>

      <!-- Timeout branch -->
      <line x1="417" y1="126" x2="417" y2="178" class="dg-lred" marker-end="url(#dg-arr-r)"/>
      <text x="428" y="158" class="dg-tr">[Time &gt; 10 min] / отмена</text>

      <rect x="349" y="180" width="136" height="44" rx="12" class="dg-red"/>
      <text x="417" y="207" text-anchor="middle" class="dg-tb">Отменён</text>

      <!-- End 2 -->
      <line x1="485" y1="202" x2="528" y2="202" class="dg-line" marker-end="url(#dg-arr)"/>
      <circle cx="546" cy="202" r="14" class="dg-tri"/>
      <circle cx="546" cy="202" r="8" class="dg-dot"/>
      <text x="546" y="234" text-anchor="middle" class="dg-tm">End State</text>
    </svg>`
  },

  "activity": {
    title: "Диаграмма Activity (Swimlanes, Decision и Fork/Join)",
    caption: "Дорожки (Swimlanes) распределяют ответственность, ромб (Decision) — условие, толстые линии (Synchronization) — параллельные потоки.",
    svg: `<svg class="dg-svg" viewBox="0 0 820 338">
      <!-- Swimlanes -->
      <rect x="20" y="14" width="244" height="310" class="dg-lane"/>
      <rect x="264" y="14" width="272" height="310" class="dg-lane"/>
      <rect x="536" y="14" width="264" height="310" class="dg-lane"/>
      <rect x="20" y="14" width="244" height="34" class="dg-acc"/>
      <rect x="264" y="14" width="272" height="34" class="dg-teal"/>
      <rect x="536" y="14" width="264" height="34" class="dg-amb"/>
      <text x="142" y="36" text-anchor="middle" class="dg-tb">Покупатель</text>
      <text x="400" y="36" text-anchor="middle" class="dg-tb">Система</text>
      <text x="668" y="36" text-anchor="middle" class="dg-tb">Работник склада</text>

      <!-- Initial -->
      <circle cx="142" cy="70" r="9" class="dg-dot"/>
      <line x1="142" y1="79" x2="142" y2="98" class="dg-line" marker-end="url(#dg-arr)"/>

      <!-- Заполнить заказ -->
      <rect x="60" y="100" width="164" height="38" rx="18" class="dg-acc"/>
      <text x="142" y="124" text-anchor="middle" class="dg-tb">Заполнить заказ</text>

      <!-- -> Зарегистрировать -->
      <line x1="224" y1="119" x2="312" y2="119" class="dg-line" marker-end="url(#dg-arr)"/>
      <rect x="314" y="100" width="172" height="38" rx="18" class="dg-teal"/>
      <text x="400" y="124" text-anchor="middle" class="dg-tb">Зарегистрировать</text>

      <!-- -> Decision -->
      <line x1="400" y1="138" x2="400" y2="156" class="dg-line" marker-end="url(#dg-arr)"/>
      <polygon points="400,158 438,182 400,206 362,182" class="dg-amb"/>
      <text x="400" y="186" text-anchor="middle" class="dg-tb">Есть?</text>

      <!-- [нет] -> Подтвердить отказ -->
      <line x1="362" y1="182" x2="226" y2="182" class="dg-lred" marker-end="url(#dg-arr-r)"/>
      <text x="304" y="174" text-anchor="middle" class="dg-tr">[нет]</text>
      <rect x="52" y="163" width="172" height="38" rx="18" class="dg-red"/>
      <text x="138" y="187" text-anchor="middle" class="dg-tb">Получить отказ</text>
      <line x1="138" y1="201" x2="138" y2="236" class="dg-line" marker-end="url(#dg-arr)"/>
      <circle cx="138" cy="252" r="13" class="dg-tri"/>
      <circle cx="138" cy="252" r="8" class="dg-dot"/>

      <!-- [да] -> Fork -->
      <polyline points="438,182 668,182 668,196" class="dg-lgrn" marker-end="url(#dg-arr-g)"/>
      <text x="494" y="174" text-anchor="middle" class="dg-tt">[да]</text>
      <rect x="572" y="198" width="192" height="6" rx="2" class="dg-bar"/>
      <text x="562" y="205" text-anchor="end" class="dg-tm">fork</text>

      <!-- Parallel actions -->
      <line x1="608" y1="204" x2="608" y2="224" class="dg-line" marker-end="url(#dg-arr)"/>
      <line x1="728" y1="204" x2="728" y2="224" class="dg-line" marker-end="url(#dg-arr)"/>

      <rect x="554" y="226" width="108" height="34" rx="15" class="dg-teal"/>
      <text x="608" y="248" text-anchor="middle" class="dg-t">Собрать заказ</text>
      <rect x="674" y="226" width="108" height="34" rx="15" class="dg-acc"/>
      <text x="728" y="248" text-anchor="middle" class="dg-t">E-mail клиенту</text>

      <!-- Join -> Final -->
      <line x1="608" y1="260" x2="608" y2="278" class="dg-line" marker-end="url(#dg-arr)"/>
      <line x1="728" y1="260" x2="728" y2="278" class="dg-line" marker-end="url(#dg-arr)"/>
      <rect x="572" y="280" width="192" height="6" rx="2" class="dg-bar"/>
      <text x="562" y="287" text-anchor="end" class="dg-tm">join</text>
      <line x1="668" y1="286" x2="668" y2="296" class="dg-line" marker-end="url(#dg-arr)"/>
      <circle cx="668" cy="308" r="11" class="dg-tri"/>
      <circle cx="668" cy="308" r="6" class="dg-dot"/>
    </svg>`
  },

  "sequence": {
    title: "Диаграмма Sequence (обмен сообщениями во времени)",
    caption: "Время течёт сверху вниз. Показаны линии жизни (Lifeline), фокус активации, вызов, Create, сообщение себе (Self), возврат и Destroy (×).",
    svg: `<svg class="dg-svg" viewBox="0 0 820 295">
      <!-- Headers -->
      <rect x="35" y="16" width="136" height="38" rx="8" class="dg-acc"/>
      <text x="103" y="40" text-anchor="middle" class="dg-tb">:Пользователь</text>

      <rect x="232" y="16" width="142" height="38" rx="8" class="dg-teal"/>
      <text x="303" y="40" text-anchor="middle" class="dg-tb">:ОкноРегистр</text>

      <rect x="434" y="16" width="142" height="38" rx="8" class="dg-box"/>
      <text x="505" y="40" text-anchor="middle" class="dg-tb">:УпрРегистр</text>

      <rect x="638" y="16" width="146" height="38" rx="8" class="dg-amb"/>
      <text x="711" y="40" text-anchor="middle" class="dg-tb">:ДанныеПокуп</text>

      <!-- Lifelines -->
      <line x1="103" y1="54" x2="103" y2="278" class="dg-dash"/>
      <line x1="303" y1="54" x2="303" y2="278" class="dg-dash"/>
      <line x1="505" y1="54" x2="505" y2="278" class="dg-dash"/>
      <line x1="711" y1="54" x2="711" y2="236" class="dg-dash"/>

      <!-- Activation bars -->
      <rect x="297" y="80" width="12" height="176" class="dg-teal"/>
      <rect x="499" y="108" width="12" height="142" class="dg-box"/>
      <rect x="705" y="136" width="12" height="38" class="dg-amb"/>

      <!-- Messages -->
      <line x1="103" y1="84" x2="295" y2="84" class="dg-line" marker-end="url(#dg-arr)"/>
      <text x="199" y="76" text-anchor="middle" class="dg-tm">1: Регистрация()</text>

      <line x1="309" y1="112" x2="497" y2="112" class="dg-line" marker-end="url(#dg-arr)"/>
      <text x="403" y="104" text-anchor="middle" class="dg-tm">2: Submit()</text>

      <line x1="511" y1="140" x2="703" y2="140" class="dg-line" marker-end="url(#dg-arr)"/>
      <text x="607" y="132" text-anchor="middle" class="dg-tm">3: «create» / SaveData()</text>

      <line x1="703" y1="170" x2="513" y2="170" class="dg-dash" marker-end="url(#dg-arr-o)"/>
      <text x="607" y="162" text-anchor="middle" class="dg-tm">4: Return OK</text>

      <path d="M511,188 L556,188 L556,208 L513,208" class="dg-line" marker-end="url(#dg-arr)"/>
      <text x="614" y="202" text-anchor="middle" class="dg-tm">5: IsExist() (self)</text>

      <line x1="511" y1="234" x2="702" y2="234" class="dg-lred" marker-end="url(#dg-arr-r)"/>
      <text x="607" y="226" text-anchor="middle" class="dg-tr">6: Destroy()</text>
      <path d="M701,224 L721,244 M721,224 L701,244" class="dg-lred"/>

      <line x1="497" y1="250" x2="311" y2="250" class="dg-dash" marker-end="url(#dg-arr-o)"/>
      <text x="403" y="268" text-anchor="middle" class="dg-tm">7: результат регистрации</text>
    </svg>`
  },

  "collaboration": {
    title: "Диаграмма Collaboration (кооперация / структурные связи)",
    caption: "Временной шкалы нет — порядок задаёт нумерация сообщений (1, 2, 3…). В Rational Rose конвертируется в Sequence и обратно.",
    svg: `<svg class="dg-svg" viewBox="0 0 820 240">
      <!-- Кладовщик -->
      <rect x="34" y="96" width="154" height="58" rx="10" class="dg-acc"/>
      <text x="111" y="121" text-anchor="middle" class="dg-tb">:Кладовщик</text>
      <text x="111" y="139" text-anchor="middle" class="dg-tm">«business worker»</text>

      <!-- Link to Self -->
      <path d="M78,96 L78,52 L144,52 L144,96" class="dg-line"/>
      <line x1="94" y1="42" x2="128" y2="42" class="dg-line" marker-end="url(#dg-arr)"/>
      <text x="111" y="34" text-anchor="middle" class="dg-tm">2: ищет карточку (Link to Self)</text>

      <!-- Накладная -->
      <rect x="358" y="30" width="166" height="58" rx="10" class="dg-teal"/>
      <text x="441" y="55" text-anchor="middle" class="dg-tb">:Накладная</text>
      <text x="441" y="73" text-anchor="middle" class="dg-tm">«business entity»</text>

      <!-- КарточкаТовара -->
      <rect x="358" y="156" width="166" height="58" rx="10" class="dg-amb"/>
      <text x="441" y="181" text-anchor="middle" class="dg-tb">:КарточкаТовара</text>
      <text x="441" y="199" text-anchor="middle" class="dg-tm">«business entity»</text>

      <!-- Links -->
      <line x1="188" y1="112" x2="358" y2="62" class="dg-line"/>
      <rect x="206" y="64" width="132" height="17" rx="3" class="dg-pill"/>
      <text x="272" y="77" text-anchor="middle" class="dg-tm">1: берёт накладную →</text>

      <line x1="188" y1="138" x2="358" y2="184" class="dg-line"/>
      <rect x="196" y="142" width="152" height="32" rx="3" class="dg-pill"/>
      <text x="272" y="156" text-anchor="middle" class="dg-tm">3: создаёт (если нет) →</text>
      <text x="272" y="170" text-anchor="middle" class="dg-tm">4: вносит запись →</text>

      <!-- Legend -->
      <rect x="562" y="30" width="234" height="184" rx="12" class="dg-box"/>
      <text x="679" y="54" text-anchor="middle" class="dg-ta">Видимость в Link Message</text>
      <text x="580" y="82" class="dg-t"><tspan font-weight="700">Unspecified</tspan> — не задано</text>
      <text x="580" y="108" class="dg-t"><tspan font-weight="700">Field</tspan> — поле другого объекта</text>
      <text x="580" y="134" class="dg-t"><tspan font-weight="700">Parameter</tspan> — параметр метода</text>
      <text x="580" y="160" class="dg-t"><tspan font-weight="700">Local</tspan> — локально в методе</text>
      <text x="580" y="186" class="dg-t"><tspan font-weight="700">Global</tspan> — глобальный доступ</text>
    </svg>`
  },

  "component": {
    title: "Диаграмма Component (Rational Rose C++ vs Rational XDE .NET)",
    caption: "Показывает программные модули, файлы и зависимости сборки. Не путать с Deployment (железо/узлы)!",
    svg: `<svg class="dg-svg" viewBox="0 0 820 222">
      <rect x="20" y="16" width="380" height="190" rx="12" class="dg-box"/>
      <text x="210" y="39" text-anchor="middle" class="dg-ta">Rational Rose (пример Visual C++)</text>
      <rect x="135" y="56" width="150" height="44" rx="4" class="dg-acc"/>
      <rect x="125" y="64" width="18" height="9" class="dg-side"/>
      <rect x="125" y="81" width="18" height="9" class="dg-side"/>
      <text x="214" y="83" text-anchor="middle" class="dg-tb">Client.exe</text>

      <rect x="44" y="136" width="148" height="48" rx="4" class="dg-teal"/>
      <text x="118" y="157" text-anchor="middle" class="dg-tb">CardReader.h</text>
      <text x="118" y="174" text-anchor="middle" class="dg-tm">Package specification</text>

      <rect x="228" y="136" width="154" height="48" rx="4" class="dg-amb"/>
      <text x="305" y="157" text-anchor="middle" class="dg-tb">CardReader.cpp</text>
      <text x="305" y="174" text-anchor="middle" class="dg-tm">Package body</text>

      <line x1="186" y1="100" x2="128" y2="134" class="dg-dash" marker-end="url(#dg-arr-o)"/>
      <line x1="228" y1="160" x2="194" y2="160" class="dg-dash" marker-end="url(#dg-arr-o)"/>

      <rect x="424" y="16" width="376" height="190" rx="12" class="dg-box"/>
      <text x="612" y="39" text-anchor="middle" class="dg-tt">Rational XDE (.NET / C#)</text>
      <rect x="450" y="82" width="134" height="58" rx="6" class="dg-acc"/>
      <text x="517" y="108" text-anchor="middle" class="dg-tb">OrderService</text>
      <text x="517" y="126" text-anchor="middle" class="dg-tm">«Component»</text>

      <circle cx="626" cy="111" r="9" class="dg-tri"/>
      <line x1="584" y1="111" x2="617" y2="111" class="dg-line"/>
      <text x="626" y="92" text-anchor="middle" class="dg-tm">IOrder</text>

      <rect x="668" y="82" width="112" height="58" rx="6" class="dg-teal"/>
      <text x="724" y="108" text-anchor="middle" class="dg-tb">WebUI</text>
      <text x="724" y="126" text-anchor="middle" class="dg-tm">«Component»</text>
      <line x1="668" y1="111" x2="637" y2="111" class="dg-dash" marker-end="url(#dg-arr-o)"/>
      <text x="612" y="178" text-anchor="middle" class="dg-tm">Reside — принадлежность класса компоненту</text>
    </svg>`
  },

  "class-relations": {
    title: "Все основные виды связей на диаграмме Class (UML)",
    caption: "Ромб всегда со стороны ЦЕЛОГО, треугольник — со стороны РОДИТЕЛЯ или ИНТЕРФЕЙСА.",
    svg: `<svg class="dg-svg" viewBox="0 0 820 302">
      <line x1="250" y1="30" x2="426" y2="30" class="dg-line"/>
      <text x="26" y="34" class="dg-tb">Association (ассоциация)</text>
      <text x="448" y="34" class="dg-tm">структурная связь объектов (может быть двунаправленной)</text>

      <line x1="250" y1="68" x2="424" y2="68" class="dg-line" marker-end="url(#dg-arr-o)"/>
      <text x="26" y="72" class="dg-tb">Directed Association</text>
      <text x="448" y="72" class="dg-tm">навигация в одну сторону (класс-источник хранит ссылку)</text>

      <line x1="250" y1="106" x2="424" y2="106" class="dg-dash" marker-end="url(#dg-arr-o)"/>
      <text x="26" y="110" class="dg-tb">Dependency (зависимость)</text>
      <text x="448" y="110" class="dg-tm">временное использование (параметр/вызов); изменение влияет</text>

      <polygon points="250,144 264,136 278,144 264,152" class="dg-dia-o"/>
      <line x1="278" y1="144" x2="426" y2="144" class="dg-line"/>
      <text x="26" y="148" class="dg-tb">Aggregation (агрегация)</text>
      <text x="448" y="148" class="dg-tm">целое — часть (слабое владение, часть живёт сама)</text>

      <polygon points="250,182 264,174 278,182 264,190" class="dg-dia-f"/>
      <line x1="278" y1="182" x2="426" y2="182" class="dg-line"/>
      <text x="26" y="186" class="dg-tb">Composition (композиция)</text>
      <text x="448" y="186" class="dg-tm">целое — часть (сильное владение, общий жизненный цикл)</text>

      <line x1="250" y1="220" x2="412" y2="220" class="dg-line"/>
      <polygon points="426,220 412,212 412,228" class="dg-tri"/>
      <text x="26" y="224" class="dg-tb">Generalization (наслед.)</text>
      <text x="448" y="224" class="dg-tm">потомок наследует свойства и методы родителя</text>

      <line x1="250" y1="258" x2="412" y2="258" class="dg-dash"/>
      <polygon points="426,258 412,250 412,266" class="dg-tri"/>
      <text x="26" y="262" class="dg-tb">Realization (реализация)</text>
      <text x="448" y="262" class="dg-tm">класс реализует интерфейс (в Rose также шаблоны классов)</text>

      <text x="410" y="290" text-anchor="middle" class="dg-tm">Видимость: + public | − private | # protected | ~ package. Связи XDE: Bind, Usage, Friend Permission, Abstraction, Instantiate.</text>
    </svg>`
  },

  "facade-uml": {
    title: "Шаблон проектирования «Фасад» (Facade) в нотации UML",
    caption: "Параметризованная кооперация: единый интерфейс IFacade скрывает сложность подсистемы. Пунктирная стрелка с треугольником — реализация!",
    svg: `<svg class="dg-svg" viewBox="0 0 820 238">
      <ellipse cx="410" cy="126" rx="342" ry="96" class="dg-dash"/>
      <rect x="462" y="16" width="302" height="32" rx="4" class="dg-box"/>
      <text x="613" y="36" text-anchor="middle" class="dg-tm">Facade, IFacade, IConcreteClass, ConcreteClass</text>

      <rect x="140" y="72" width="186" height="46" rx="6" class="dg-teal"/>
      <text x="233" y="91" text-anchor="middle" class="dg-tm">«interface»</text>
      <text x="233" y="108" text-anchor="middle" class="dg-tb">IConcreteClass</text>
      <rect x="140" y="150" width="186" height="42" rx="6" class="dg-box"/>
      <text x="233" y="176" text-anchor="middle" class="dg-tb">ConcreteClass</text>
      <line x1="233" y1="150" x2="233" y2="128" class="dg-dash"/>
      <polygon points="233,119 226,130 240,130" class="dg-tri"/>

      <rect x="480" y="72" width="186" height="46" rx="6" class="dg-acc"/>
      <text x="573" y="91" text-anchor="middle" class="dg-tm">«interface»</text>
      <text x="573" y="108" text-anchor="middle" class="dg-tb">IFacade</text>
      <rect x="480" y="150" width="186" height="42" rx="6" class="dg-amb"/>
      <text x="573" y="176" text-anchor="middle" class="dg-tb">Facade</text>
      <line x1="573" y1="150" x2="573" y2="128" class="dg-dash"/>
      <polygon points="573,119 566,130 580,130" class="dg-tri"/>

      <line x1="480" y1="95" x2="328" y2="95" class="dg-line" marker-end="url(#dg-arr-o)"/>
      <text x="342" y="86" class="dg-tm">1..*</text>
      <text x="466" y="86" text-anchor="end" class="dg-tm">1</text>
      <text x="403" y="114" text-anchor="middle" class="dg-tm">делегирует вызовы</text>
    </svg>`
  },

  "observer-uml": {
    title: "Шаблон проектирования «Наблюдатель» (Observer) в нотации UML",
    caption: "Подписка «один ко многим»: изменение ConcreteSubject уведомляет всех Observer (напр. Таблица MS Access → диаграммы).",
    svg: `<svg class="dg-svg" viewBox="0 0 820 238">
      <ellipse cx="410" cy="126" rx="342" ry="96" class="dg-dash"/>
      <rect x="438" y="16" width="332" height="32" rx="4" class="dg-box"/>
      <text x="604" y="36" text-anchor="middle" class="dg-tm">Subject, Observer, ConcreteSubject, ConcreteObserver</text>

      <rect x="140" y="72" width="190" height="46" rx="6" class="dg-acc"/>
      <text x="235" y="91" text-anchor="middle" class="dg-tm">abstract</text>
      <text x="235" y="108" text-anchor="middle" class="dg-tb">Subject</text>
      <rect x="140" y="150" width="190" height="42" rx="6" class="dg-box"/>
      <text x="235" y="176" text-anchor="middle" class="dg-tb">ConcreteSubject</text>
      <line x1="235" y1="150" x2="235" y2="128" class="dg-line"/>
      <polygon points="235,119 228,130 242,130" class="dg-tri"/>

      <rect x="480" y="72" width="190" height="46" rx="6" class="dg-teal"/>
      <text x="575" y="91" text-anchor="middle" class="dg-tm">abstract / interface</text>
      <text x="575" y="108" text-anchor="middle" class="dg-tb">Observer</text>
      <rect x="480" y="150" width="190" height="42" rx="6" class="dg-amb"/>
      <text x="575" y="176" text-anchor="middle" class="dg-tb">ConcreteObserver</text>
      <line x1="575" y1="150" x2="575" y2="128" class="dg-line"/>
      <polygon points="575,119 568,130 582,130" class="dg-tri"/>

      <line x1="330" y1="95" x2="478" y2="95" class="dg-line" marker-end="url(#dg-arr-o)"/>
      <text x="342" y="86" class="dg-tm">1</text>
      <text x="466" y="86" text-anchor="end" class="dg-tm">1..*</text>
      <text x="404" y="114" text-anchor="middle" class="dg-tm">notify() → update()</text>
    </svg>`
  },

  "analysis-bce": {
    title: "Модель анализа: стереотипы Boundary, Control, Entity",
    caption: "Три стереотипа разделяют взаимодействие с актором (Boundary), координацию сценария (Control) и хранение данных (Entity).",
    svg: `<svg class="dg-svg" viewBox="0 0 820 206">
      <circle cx="70" cy="70" r="12" class="dg-tri"/>
      <path d="M70,82 L70,115 M52,94 L88,94 M70,115 L55,136 M70,115 L85,136" class="dg-line"/>
      <text x="70" y="156" text-anchor="middle" class="dg-tb">Актор</text>

      <!-- Boundary -->
      <line x1="176" y1="74" x2="176" y2="118" class="dg-line"/>
      <line x1="176" y1="96" x2="196" y2="96" class="dg-line"/>
      <circle cx="224" cy="96" r="28" class="dg-acc"/>
      <text x="218" y="148" text-anchor="middle" class="dg-tb">«boundary»</text>
      <text x="218" y="166" text-anchor="middle" class="dg-tm">Окно / форма / UI</text>

      <!-- Control -->
      <circle cx="445" cy="96" r="28" class="dg-teal"/>
      <path d="M441,68 L450,60 M441,68 L450,76" class="dg-line"/>
      <text x="445" y="148" text-anchor="middle" class="dg-tb">«control»</text>
      <text x="445" y="166" text-anchor="middle" class="dg-tm">Координатор сценария</text>

      <!-- Entity -->
      <circle cx="676" cy="96" r="28" class="dg-amb"/>
      <line x1="648" y1="124" x2="704" y2="124" class="dg-line"/>
      <text x="676" y="148" text-anchor="middle" class="dg-tb">«entity»</text>
      <text x="676" y="166" text-anchor="middle" class="dg-tm">Данные / БД / сущность</text>

      <line x1="96" y1="96" x2="172" y2="96" class="dg-line" marker-end="url(#dg-arr-o)"/>
      <line x1="252" y1="96" x2="414" y2="96" class="dg-line" marker-end="url(#dg-arr-o)"/>
      <text x="333" y="86" text-anchor="middle" class="dg-tm">сообщение</text>
      <line x1="474" y1="96" x2="644" y2="96" class="dg-line" marker-end="url(#dg-arr-o)"/>
      <text x="559" y="86" text-anchor="middle" class="dg-tm">запрос / сохранение</text>
    </svg>`
  },

  "subsystems": {
    title: "Декомпозиция на подсистемы: горизонтальное vs вертикальное",
    caption: "Цель хорошей декомпозиции — высокая внутренняя связность (cohesion) и слабое внешнее сцепление (coupling).",
    svg: `<svg class="dg-svg" viewBox="0 0 820 222">
      <text x="200" y="26" text-anchor="middle" class="dg-ta">Горизонтальное разделение</text>
      <rect x="40" y="42" width="320" height="44" rx="10" class="dg-acc"/>
      <text x="200" y="69" text-anchor="middle" class="dg-tb">Подсистема UI (Boundary-классы)</text>
      <rect x="40" y="98" width="320" height="44" rx="10" class="dg-teal"/>
      <text x="200" y="125" text-anchor="middle" class="dg-tb">Подсистема логики (Control-классы)</text>
      <rect x="40" y="154" width="320" height="44" rx="10" class="dg-amb"/>
      <text x="200" y="181" text-anchor="middle" class="dg-tb">Подсистема данных (Entity-классы)</text>

      <line x1="410" y1="16" x2="410" y2="206" class="dg-dash"/>

      <text x="615" y="26" text-anchor="middle" class="dg-tt">Вертикальное разделение (книж. магазин)</text>
      <rect x="455" y="42" width="146" height="72" rx="10" class="dg-acc"/>
      <text x="528" y="74" text-anchor="middle" class="dg-tb">Регистрация</text>
      <text x="528" y="93" text-anchor="middle" class="dg-tm">UI + логика + БД</text>
      <rect x="625" y="42" width="146" height="72" rx="10" class="dg-teal"/>
      <text x="698" y="74" text-anchor="middle" class="dg-tb">Каталог</text>
      <text x="698" y="93" text-anchor="middle" class="dg-tm">UI + логика + БД</text>
      <rect x="455" y="128" width="146" height="72" rx="10" class="dg-amb"/>
      <text x="528" y="160" text-anchor="middle" class="dg-tb">Заказы</text>
      <text x="528" y="179" text-anchor="middle" class="dg-tm">UI + логика + БД</text>
      <rect x="625" y="128" width="146" height="72" rx="10" class="dg-box"/>
      <text x="698" y="160" text-anchor="middle" class="dg-tb">Сервис / Почта</text>
      <text x="698" y="179" text-anchor="middle" class="dg-tm">отправка e-mail</text>
    </svg>`
  },

  "roundtrip": {
    title: "Прямое, обратное проектирование и синхронизация (Rose vs XDE)",
    caption: "Round-trip engineering удерживает UML-модель и исходный код согласованными.",
    svg: `<svg class="dg-svg" viewBox="0 0 820 205">
      <rect x="40" y="54" width="210" height="90" rx="12" class="dg-acc"/>
      <text x="145" y="92" text-anchor="middle" class="dg-tb">UML-модель</text>
      <text x="145" y="114" text-anchor="middle" class="dg-tm">классы, атрибуты, связи</text>

      <rect x="570" y="54" width="210" height="90" rx="12" class="dg-teal"/>
      <text x="675" y="92" text-anchor="middle" class="dg-tb">Исходный код</text>
      <text x="675" y="114" text-anchor="middle" class="dg-tm">VC++ / C# / VB.NET</text>

      <line x1="252" y1="80" x2="566" y2="80" class="dg-lacc" marker-end="url(#dg-arr-a)"/>
      <text x="409" y="70" text-anchor="middle" class="dg-ta">Forward: Update Code / Generate Code</text>

      <line x1="566" y1="120" x2="254" y2="120" class="dg-lgrn" marker-end="url(#dg-arr-g)"/>
      <text x="409" y="140" text-anchor="middle" class="dg-tt">Reverse: Update Model / Synchronize</text>

      <text x="410" y="179" text-anchor="middle" class="dg-tm">Rose: Component Assignment Tool + Model Assistant | XDE: 4 триггера Automatic Synchronization</text>
    </svg>`
  },

  "web-model": {
    title: "Web-модель: Client Page, HTML Form и Server Page",
    caption: "Стереотипы классов и связей для моделирования Web-приложений в Rational Rose (Web Modeler) и XDE (ASP.NET Code-Behind).",
    svg: `<svg class="dg-svg" viewBox="0 0 820 192">
      <rect x="30" y="60" width="142" height="72" rx="10" class="dg-acc"/>
      <text x="101" y="90" text-anchor="middle" class="dg-tb">Client Page</text>
      <text x="101" y="110" text-anchor="middle" class="dg-tm">HTML / JS / VBScript</text>

      <rect x="255" y="60" width="142" height="72" rx="10" class="dg-amb"/>
      <text x="326" y="90" text-anchor="middle" class="dg-tb">HTML Form</text>
      <text x="326" y="110" text-anchor="middle" class="dg-tm">поля ввода (атрибуты)</text>

      <rect x="480" y="60" width="142" height="72" rx="10" class="dg-teal"/>
      <text x="551" y="90" text-anchor="middle" class="dg-tb">Server Page</text>
      <text x="551" y="110" text-anchor="middle" class="dg-tm">ASP / JSP / ASP.NET</text>

      <rect x="680" y="60" width="112" height="72" rx="10" class="dg-box"/>
      <text x="736" y="90" text-anchor="middle" class="dg-tb">Code-Behind</text>
      <text x="736" y="110" text-anchor="middle" class="dg-tm">Page_Load()</text>

      <polygon points="172,96 185,88 198,96 185,104" class="dg-dia-o"/>
      <line x1="198" y1="96" x2="255" y2="96" class="dg-line"/>
      <text x="216" y="83" text-anchor="middle" class="dg-tm">агрегация</text>

      <line x1="397" y1="96" x2="478" y2="96" class="dg-dash" marker-end="url(#dg-arr-o)"/>
      <text x="438" y="85" text-anchor="middle" class="dg-tm">«submit»</text>

      <path d="M551,60 L551,28 L101,28 L101,58" class="dg-dash" marker-end="url(#dg-arr-o)"/>
      <rect x="172" y="12" width="308" height="17" rx="3" class="dg-pill"/>
      <text x="326" y="25" text-anchor="middle" class="dg-tm">«build» — сервер динамически формирует клиентскую страницу</text>

      <line x1="622" y1="96" x2="678" y2="96" class="dg-line" marker-end="url(#dg-arr-o)"/>
      <text x="410" y="168" text-anchor="middle" class="dg-tm">Rose: Link, Submit, Build, Redirect (ASP), Includes, Forward (JSP) | XDE: NETLink, NETRegister, NETTransfer, NETExecute, Redirect</text>
    </svg>`
  },

  "rup-matrix": {
    title: "Двумерная архитектура RUP: статический и динамический аспекты",
    caption: "По горизонтали — динамика (фазы, итерации, вехи). По вертикали — статика (роли, виды деятельности, артефакты, дисциплины).",
    svg: `<svg class="dg-svg" viewBox="0 0 820 228">
      <rect x="170" y="16" width="150" height="44" rx="8" class="dg-acc"/>
      <text x="245" y="35" text-anchor="middle" class="dg-tb">1. Начальная</text>
      <text x="245" y="51" text-anchor="middle" class="dg-tm">Inception (LCO)</text>

      <rect x="330" y="16" width="150" height="44" rx="8" class="dg-teal"/>
      <text x="405" y="35" text-anchor="middle" class="dg-tb">2. Разработка</text>
      <text x="405" y="51" text-anchor="middle" class="dg-tm">Elaboration (LCA)</text>

      <rect x="490" y="16" width="150" height="44" rx="8" class="dg-amb"/>
      <text x="565" y="35" text-anchor="middle" class="dg-tb">3. Конструирование</text>
      <text x="565" y="51" text-anchor="middle" class="dg-tm">Construction (IOC)</text>

      <rect x="650" y="16" width="150" height="44" rx="8" class="dg-side"/>
      <text x="725" y="35" text-anchor="middle" class="dg-tb">4. Ввод в действие</text>
      <text x="725" y="51" text-anchor="middle" class="dg-tm">Transition (PR)</text>

      <rect x="16" y="72" width="784" height="32" rx="6" class="dg-box"/>
      <text x="28" y="92" class="dg-tb">Требования</text>
      <path d="M180,98 Q260,74 370,76 T630,94 L780,96" class="dg-lacc"/>

      <rect x="16" y="110" width="784" height="32" rx="6" class="dg-box"/>
      <text x="28" y="130" class="dg-tb">Анализ и проект.</text>
      <path d="M180,136 Q330,132 415,114 T640,132 L780,136" class="dg-lgrn"/>

      <rect x="16" y="148" width="784" height="32" rx="6" class="dg-box"/>
      <text x="28" y="168" class="dg-tb">Реализация / Тест</text>
      <path d="M180,175 Q380,174 565,152 Q650,156 780,172" fill="none" stroke="#d97706" stroke-width="2.4"/>

      <rect x="16" y="186" width="784" height="28" rx="6" class="dg-side"/>
      <text x="408" y="204" text-anchor="middle" class="dg-tm">6 основных дисциплин + 3 вспомогательные (конфигурация и изменения, управление проектом, инфраструктура)</text>
    </svg>`
  },

  "oracle-cdm": {
    title: "Этапы и процессы в технологии Oracle Method / CDM",
    caption: "6 этапов жизненного цикла задают крупные интервалы; сквозные процессы CDM (11 видов работ) и PJM проходят через них.",
    svg: `<svg class="dg-svg" viewBox="0 0 820 206">
      <rect x="20" y="26" width="118" height="48" rx="9" class="dg-acc"/>
      <text x="79" y="55" text-anchor="middle" class="dg-tb">1. Стратегия</text>
      <rect x="150" y="26" width="118" height="48" rx="9" class="dg-acc"/>
      <text x="209" y="55" text-anchor="middle" class="dg-tb">2. Анализ</text>
      <rect x="280" y="26" width="128" height="48" rx="9" class="dg-teal"/>
      <text x="344" y="55" text-anchor="middle" class="dg-tb">3. Проектиров.</text>
      <rect x="420" y="26" width="122" height="48" rx="9" class="dg-amb"/>
      <text x="481" y="55" text-anchor="middle" class="dg-tb">4. Реализация</text>
      <rect x="554" y="26" width="118" height="48" rx="9" class="dg-side"/>
      <text x="613" y="55" text-anchor="middle" class="dg-tb">5. Внедрение</text>
      <rect x="684" y="26" width="118" height="48" rx="9" class="dg-side"/>
      <text x="743" y="55" text-anchor="middle" class="dg-tb">6. Эксплуат.</text>

      <rect x="20" y="96" width="782" height="48" rx="10" class="dg-box"/>
      <text x="411" y="116" text-anchor="middle" class="dg-ta">Процессы CDM (выполняются на протяжении нескольких этапов)</text>
      <text x="411" y="135" text-anchor="middle" class="dg-tm">Бизнес-требования • Сущ. системы • Тех. архитектура • БД и модули • Конверт. данных • Док./Тест/Обучение • Внедрение • Поддержка</text>

      <rect x="20" y="158" width="782" height="32" rx="8" class="dg-teal"/>
      <text x="411" y="178" text-anchor="middle" class="dg-t">PJM: управление проектом и отчётностью, работой, ресурсами, качеством | Также: AIM, BPR, OCM</text>
    </svg>`
  },

  "ui-usability": {
    title: "Взаимосвязь «Интерфейс ↔ Юзабилити» и метрики ISO 9241-11",
    caption: "Качество интерфейса проверяется итерационно на реальных сценариях и улучшает метрики юзабилити.",
    svg: `<svg class="dg-svg" viewBox="0 0 820 206">
      <rect x="28" y="34" width="230" height="72" rx="12" class="dg-acc"/>
      <text x="143" y="64" text-anchor="middle" class="dg-tb">Пользовательский</text>
      <text x="143" y="83" text-anchor="middle" class="dg-tb">интерфейс (UI)</text>

      <line x1="258" y1="58" x2="366" y2="58" class="dg-lacc" marker-end="url(#dg-arr-a)"/>
      <text x="313" y="49" text-anchor="middle" class="dg-tm">влияет</text>
      <line x1="368" y1="84" x2="260" y2="84" class="dg-lgrn" marker-end="url(#dg-arr-g)"/>
      <text x="313" y="102" text-anchor="middle" class="dg-tm">диктует правки</text>

      <rect x="370" y="34" width="200" height="72" rx="12" class="dg-teal"/>
      <text x="470" y="64" text-anchor="middle" class="dg-tb">Юзабилити</text>
      <text x="470" y="83" text-anchor="middle" class="dg-tm">(ISO 9241-11:2018)</text>

      <rect x="600" y="20" width="194" height="100" rx="10" class="dg-amb"/>
      <text x="697" y="42" text-anchor="middle" class="dg-tb">4 показателя</text>
      <text x="614" y="63" class="dg-tm">1. Результативность</text>
      <text x="614" y="80" class="dg-tm">2. Эффективность</text>
      <text x="614" y="97" class="dg-tm">3. Удовлетворённость</text>
      <text x="614" y="113" class="dg-tm">4. Обучаемость / повтор</text>

      <rect x="28" y="136" width="766" height="50" rx="10" class="dg-box"/>
      <text x="411" y="156" text-anchor="middle" class="dg-ta">7 свойств интерфейса (Е. А. Дудник)</text>
      <text x="411" y="175" text-anchor="middle" class="dg-tm">Естественность • Согласованность • Дружественность • Обратная связь • Простота • Гибкость • Эстетическая привлекательность</text>
    </svg>`
  },

  "five-aspects": {
    title: "Пять аспектов успешного создания прикладных программных систем",
    caption: "Вопросы 51 и 52 объединяют пять взаимосвязанных сторон успеха программного проекта.",
    svg: `<svg class="dg-svg" viewBox="0 0 820 185">
      <rect x="18" y="24" width="148" height="118" rx="12" class="dg-acc"/>
      <text x="92" y="54" text-anchor="middle" class="dg-tb">1. Аналит.</text>
      <text x="92" y="76" text-anchor="middle" class="dg-tm">понимание задачи,</text>
      <text x="92" y="93" text-anchor="middle" class="dg-tm">модель ДО,</text>
      <text x="92" y="110" text-anchor="middle" class="dg-tm">требования</text>

      <rect x="178" y="24" width="148" height="118" rx="12" class="dg-acc"/>
      <text x="252" y="54" text-anchor="middle" class="dg-tb">2. Процессный</text>
      <text x="252" y="76" text-anchor="middle" class="dg-tm">этапы, итерации,</text>
      <text x="252" y="93" text-anchor="middle" class="dg-tm">контроль рисков,</text>
      <text x="252" y="110" text-anchor="middle" class="dg-tm">роли и правила</text>

      <rect x="338" y="24" width="148" height="118" rx="12" class="dg-acc"/>
      <text x="412" y="54" text-anchor="middle" class="dg-tb">3. Архитектур.</text>
      <text x="412" y="76" text-anchor="middle" class="dg-tm">подсистемы,</text>
      <text x="412" y="93" text-anchor="middle" class="dg-tm">интерфейсы,</text>
      <text x="412" y="110" text-anchor="middle" class="dg-tm">платформа</text>

      <rect x="498" y="24" width="148" height="118" rx="12" class="dg-teal"/>
      <text x="572" y="54" text-anchor="middle" class="dg-tb">4. Инструм.</text>
      <text x="572" y="76" text-anchor="middle" class="dg-tm">RequisitePro,</text>
      <text x="572" y="93" text-anchor="middle" class="dg-tm">Rose/XDE, SoDA,</text>
      <text x="572" y="110" text-anchor="middle" class="dg-tm">ClearCase/Quest</text>

      <rect x="658" y="24" width="144" height="118" rx="12" class="dg-teal"/>
      <text x="730" y="54" text-anchor="middle" class="dg-tb">5. Командный</text>
      <text x="730" y="76" text-anchor="middle" class="dg-tm">компетенции,</text>
      <text x="730" y="93" text-anchor="middle" class="dg-tm">роли, ревью,</text>
      <text x="730" y="110" text-anchor="middle" class="dg-tm">связь с заказч.</text>

      <text x="252" y="166" text-anchor="middle" class="dg-ta">Вопрос 51</text>
      <text x="651" y="166" text-anchor="middle" class="dg-tt">Вопрос 52</text>
    </svg>`
  },

  "domain-model": {
    title: "Доменная модель: Виртуальный книжный магазин",
    caption: "Рис. 13.1 — Модель предметной области (только понятия бизнеса и направленные ассоциации Directed Association).",
    svg: `<svg class="dg-svg" viewBox="0 0 820 400">
      <!-- Связи (рисуем до плашек, чтобы линии аккуратно подходили к блокам) -->
      <!-- 1. Покупатель -> Каталог -->
      <line x1="176" y1="134" x2="328" y2="72" class="dg-line" marker-end="url(#dg-arr-o)"/>
      <!-- 2. Покупатель -> Корзина -->
      <line x1="176" y1="158" x2="328" y2="194" class="dg-line" marker-end="url(#dg-arr-o)"/>
      <!-- 3. Покупатель -> Заказ -->
      <line x1="142" y1="184" x2="328" y2="308" class="dg-line" marker-end="url(#dg-arr-o)"/>
      <!-- 4. Администратор -> Заказ -->
      <line x1="176" y1="336" x2="328" y2="336" class="dg-line" marker-end="url(#dg-arr-o)"/>
      <!-- 5. Книги -> Каталог -->
      <line x1="644" y1="67" x2="486" y2="67" class="dg-line" marker-end="url(#dg-arr-o)"/>
      <!-- 6. Книги -> Корзина -->
      <line x1="644" y1="96" x2="486" y2="184" class="dg-line" marker-end="url(#dg-arr-o)"/>
      <!-- 7. Книги -> Заказ -->
      <line x1="644" y1="112" x2="486" y2="304" class="dg-line" marker-end="url(#dg-arr-o)"/>
      <!-- 8. Корзина -> Заказ -->
      <line x1="407" y1="234" x2="407" y2="290" class="dg-line" marker-end="url(#dg-arr-o)"/>
      <!-- 9. Книги -> Автор -->
      <line x1="732" y1="112" x2="732" y2="166" class="dg-line" marker-end="url(#dg-arr-o)"/>
      <!-- 10. Книги -> Издательство (огибает слева «Автор») -->
      <path d="M672,112 C618,168 604,232 674,300" class="dg-line" marker-end="url(#dg-arr-o)"/>

      <!-- Подписи на связях -->
      <rect x="198" y="94" width="108" height="17" rx="3" class="dg-pill"/>
      <text x="252" y="107" text-anchor="middle" class="dg-tm">Просматривает</text>

      <rect x="192" y="167" width="120" height="17" rx="3" class="dg-pill"/>
      <text x="252" y="180" text-anchor="middle" class="dg-tm">Складывает книги</text>

      <rect x="206" y="237" width="58" height="17" rx="3" class="dg-pill"/>
      <text x="235" y="250" text-anchor="middle" class="dg-tm">Делает</text>

      <rect x="200" y="327" width="104" height="17" rx="3" class="dg-pill"/>
      <text x="252" y="340" text-anchor="middle" class="dg-tm">Меняет статус</text>

      <rect x="526" y="58" width="78" height="17" rx="3" class="dg-pill"/>
      <text x="565" y="71" text-anchor="middle" class="dg-tm">Находятся</text>

      <rect x="529" y="131" width="72" height="17" rx="3" class="dg-pill"/>
      <text x="565" y="144" text-anchor="middle" class="dg-tm">Хранятся</text>

      <rect x="518" y="214" width="76" height="17" rx="3" class="dg-pill"/>
      <text x="556" y="227" text-anchor="middle" class="dg-tm">Создаётся</text>

      <rect x="358" y="253" width="98" height="17" rx="3" class="dg-pill"/>
      <text x="407" y="266" text-anchor="middle" class="dg-tm">Оформляется</text>

      <rect x="698" y="130" width="68" height="17" rx="3" class="dg-pill"/>
      <text x="732" y="143" text-anchor="middle" class="dg-tm">Написал</text>

      <rect x="602" y="258" width="56" height="17" rx="3" class="dg-pill"/>
      <text x="630" y="271" text-anchor="middle" class="dg-tm">Издаёт</text>

      <!-- Понятия предметной области (8 блоков) -->
      <!-- Покупатель -->
      <rect x="24" y="118" width="152" height="66" class="dg-box"/>
      <rect x="24" y="118" width="152" height="30" class="dg-acc"/>
      <text x="100" y="138" text-anchor="middle" class="dg-tb">Покупатель</text>

      <!-- Администратор -->
      <rect x="24" y="302" width="152" height="66" class="dg-box"/>
      <rect x="24" y="302" width="152" height="30" class="dg-acc"/>
      <text x="100" y="322" text-anchor="middle" class="dg-tb">Администратор</text>

      <!-- Каталог -->
      <rect x="330" y="34" width="154" height="66" class="dg-box"/>
      <rect x="330" y="34" width="154" height="30" class="dg-acc"/>
      <text x="407" y="54" text-anchor="middle" class="dg-tb">Каталог</text>

      <!-- Корзина -->
      <rect x="330" y="168" width="154" height="66" class="dg-box"/>
      <rect x="330" y="168" width="154" height="30" class="dg-acc"/>
      <text x="407" y="188" text-anchor="middle" class="dg-tb">Корзина</text>

      <!-- Заказ -->
      <rect x="330" y="292" width="154" height="86" class="dg-box"/>
      <rect x="330" y="292" width="154" height="30" class="dg-acc"/>
      <text x="407" y="312" text-anchor="middle" class="dg-tb">Заказ</text>
      <text x="342" y="343" class="dg-t">Дата</text>
      <text x="342" y="363" class="dg-t">Статус</text>

      <!-- Книги -->
      <rect x="644" y="26" width="154" height="86" class="dg-box"/>
      <rect x="644" y="26" width="154" height="30" class="dg-acc"/>
      <text x="721" y="46" text-anchor="middle" class="dg-tb">Книги</text>
      <text x="656" y="77" class="dg-t">Дата_выхода</text>
      <text x="656" y="97" class="dg-t">цена</text>

      <!-- Автор -->
      <rect x="666" y="168" width="132" height="66" class="dg-box"/>
      <rect x="666" y="168" width="132" height="30" class="dg-acc"/>
      <text x="732" y="188" text-anchor="middle" class="dg-tb">Автор</text>

      <!-- Издательство -->
      <rect x="644" y="302" width="154" height="66" class="dg-box"/>
      <rect x="644" y="302" width="154" height="30" class="dg-acc"/>
      <text x="721" y="322" text-anchor="middle" class="dg-tb">Издательство</text>
    </svg>`
  }
};