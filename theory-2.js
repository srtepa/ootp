(function () {
  const DEEP = {
    11: `
      <div class="t-def"><strong>Диаграмма Use Case (вариантов использования, прецедентов)</strong> — динамическая UML-диаграмма, позволяющая составить список операций (функций), выполняемых системой, и показать внешних участников, которые с ними работают. Часто называется <strong>«диаграммой функций»</strong>. Обычно <strong>именно с неё начинается проектирование ПС</strong>.</div>

      <h3>1. Назначение и основные элементы</h3>
      <ul>
        <li><strong>Actor (действующее лицо)</strong> — внешняя по отношению к системе роль (человек, другая система или устройство); описывает всё, что происходит <em>снаружи</em>.</li>
        <li><strong>Use Case (вариант использования)</strong> — функция/сценарий, дающий актору значимый измеримый результат; описывает всё, что происходит <em>внутри</em> системы.</li>
        <li><strong>Граница системы</strong> — прямоугольник, отделяющий внутренние прецеденты от внешних акторов.</li>
        <li><strong>Пакеты (группы)</strong> — на главной диаграмме верхнего уровня (<code>Main</code>) указываются только пакеты вариантов использования; детальные диаграммы раскрывают их содержимое.</li>
      </ul>

      <h3>2. Построение в Rational Rose (Тема 4.1)</h3>
      <ul>
        <li><strong>3 способа создания новых элементов:</strong>
          <ol>
            <li>через <em>контекстное меню</em> (элемент создаётся в модели, но <strong>НЕ</strong> помещается автоматически ни на одну диаграмму — нужно перетащить из Browser);</li>
            <li>через <code>Tools =&gt; Create</code> (добавляется и в модель, и на диаграмму);</li>
            <li>через <em>строку инструментов</em> (добавляется сразу; по умолчанию 10 значков, главные — <code>Use Case</code> и <code>Actor</code>).</li>
          </ol>
        </li>
        <li><strong>Доступ к новой диаграмме:</strong> в <code>Browser</code> выбрать <code>Use Case View</code> → <code>New =&gt; Use Case Diagram</code> → ввести имя → двойной щелчок открывает её на рабочем столе.</li>
        <li><strong>3 правила построения из лекции:</strong>
          <ol>
            <li><strong>не моделировать связи между Actors</strong> (они вне сферы действия системы);</li>
            <li><strong>не соединять напрямую два Use Case</strong> (диаграмма перечисляет функции, а не задаёт порядок их выполнения);</li>
            <li><strong>каждый Use Case инициируется действующим лицом</strong> — нужна связь от <code>Actor</code> к <code>Use Case</code>.</li>
          </ol>
        </li>
        <li><strong>2 способа удаления:</strong> клавиша <code>Delete</code> на диаграмме (удаляет только значок, элемент <em>остаётся</em> в Browser и на других диаграммах); пункт <code>Delete</code> в контекстном меню <em>Browser</em> (удаляет элемент/диаграмму из всей модели). <strong>В Rose невозможно отменить удаление диаграммы и нельзя удалить <code>Main</code>-диаграмму!</strong></li>
        <li><strong>Пример банка (рис. 4.1):</strong> 3 актора (<em>клиент, банковский служащий, кредитная система</em>) и 6 действий (<em>перевести деньги, положить деньги на счёт, снять деньги со счёта, показать баланс, изменить идентификационный номер, произвести оплату</em>), соединённых однонаправленными связями.</li>
        <li><strong>Моделирование производства (бизнес-модели):</strong> служит для определения структуры/процессов организации, анализа проблем, общего понимания работы заказчиками и требований к системе. Предоставляет <strong>6 доп. значков жёлтого цвета с косой чертой</strong> (заметны на ч/б печати). Включаются: <code>RClick =&gt; Customize</code>.</li>
      </ul>

      <h3>3. Построение и связи в Rational XDE (Тема 4.2)</h3>
      <p>Создание: <code>File =&gt; New</code> → <code>Blank Model</code> → контекстное меню модели <code>Add Diagram =&gt; Add Use Case</code> → переименовать в <code>Прецеденты</code>. В XDE <em>нет</em> специальных жёлтых значков бизнес-анализа (отражает сокращённый процесс .NET), но есть полный <code>Toolbox</code> связей:</p>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Инструмент / связь</th><th>Смысл</th><th>Направление / примечание</th></tr></thead>
          <tbody>
            <tr><td><strong><code>Include</code></strong></td><td>Прецедент, являющийся <em>обязательной</em> частью главного прецедента.</td><td>Пунктирная стрелка <strong>от базового К включаемому</strong>.</td></tr>
            <tr><td><strong><code>Extend</code></strong></td><td><em>Условное расширение</em> главного прецедента (выполняется не всегда).</td><td>Пунктирная стрелка <strong>от расширяющего К базовому</strong>!</td></tr>
            <tr><td><strong><code>Access</code></strong></td><td>Зависимость одного элемента от другого на уровне доступа.</td><td>Пунктирная стрелка с ключевым словом.</td></tr>
            <tr><td><strong><code>Import</code></strong></td><td>Один элемент импортирует информацию из другого.</td><td>Используется между пакетами/элементами.</td></tr>
            <tr><td><strong><code>Association</code> / <code>Direct Association</code></strong></td><td>Простая / направленная связь (кто инициирует прецедент).</td><td>В XDE: выделить связь → <code>Properties Window</code> → <code>End2Navigable = False</code>.</td></tr>
            <tr><td><strong><code>Generalization</code></strong></td><td>Обобщение ролей (напр. <em>Покупатель</em> наследует <em>Пользователя</em>).</td><td>Сплошная линия с пустым треугольником к родителю.</td></tr>
            <tr><td><strong><code>Constraint</code> + <code>Attachment</code></strong></td><td>Ограничения, налагаемые на прецедент (напр. «только админ»).</td><td>Соединяется с элементом линией Attachment.</td></tr>
          </tbody>
        </table>
      </div>
      <div class="t-ex"><strong>Пример виртуального книжного магазина (Тема 4.2):</strong> 3 роли — <em>Покупатель книги</em>, <em>Администратор магазина</em>, <em>Директор магазина</em>; 9 функций (просмотр каталога, регистрация, корзина, оформление заказа, просмотр статуса, изменение статуса, просмотр списка заказов для руководителя, редактирование каталога, изменение данных пользователя). Прецеденты «Оформить заказ», «Отменить заказ», «Изменить статус» моделируются связью <code>«extend»</code>!</div>
      <div class="t-mem"><strong>💡 Мнемоника стрелок:</strong> <strong>«IN»</strong> = базовый <em>входит в</em> обязательную подфункцию (базовый → включаемый). <strong>«EX»</strong> = расширение <em>приклеивается к</em> базовому (расширяющий → базовый). И никогда не превращай Use Case в алгоритм!</div>
    `,

    12: `
      <div class="t-def"><strong>Диаграмма Deployment (развёртывания)</strong> — статическая UML-диаграмма для анализа <strong>аппаратной части системы</strong>: определяет физическую конфигурацию (серверы, рабочие станции, устройства), распределение процессов/компонентов по узлам и взаимодействие процессов, работающих на разных компьютерах сети.</div>

      <h3>1. Построение в Rational Rose (Тема 5.1) — самая простая по инструментам</h3>
      <p>В Rose используются всего <strong>2 основных вида аппаратных значков</strong> плюс процессы и связи:</p>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Элемент</th><th>Назначение</th><th>Примеры</th></tr></thead>
          <tbody>
            <tr><td><strong><code>Processor</code></strong></td><td>Любая техническая система, <strong>способная выполнять программы</strong> и обрабатывать данные (имеет физический ЦП).</td><td>Серверы, рабочие станции.</td></tr>
            <tr><td><strong><code>Device</code></strong></td><td>Аппаратура, <strong>НЕ обладающая вычислительной мощностью</strong> для запуска программ приложения.</td><td>Терминалы ввода/вывода, принтеры, сканеры.</td></tr>
            <tr><td><strong><code>Process</code></strong></td><td>Поток информации (исполняемый файл), работающий на конкретном процессоре.</td><td><code>OrderServerExe</code>, <code>OrderClientExe</code>, <code>ATMClientExe</code>.</td></tr>
            <tr><td><strong><code>Connection</code></strong></td><td>Физическое сетевое соединение либо интернет-ссылка. В Rose <strong>допускается связывать любую пару элементов</strong>!</td><td>LAN, Ethernet, интернет-канал.</td></tr>
          </tbody>
        </table>
      </div>
      <ul>
        <li><strong>Раздел Specification:</strong> <em>стереотипы</em> задают классификацию процессоров/устройств/связей; <em>характеристики</em> — физические параметры (скорость процессора, объём памяти, описание соединения). Текстовое описание — вкладка <code>General → Documentation</code>.</li>
        <li><strong>Пример (рис. 5.1 — система обработки заказов):</strong> 4 процессора (<em>Сервер БД</em>, <em>Сервер Приложений</em> с <code>OrderServerExe</code>, <em>Клиентская рабочая станция 1</em> с <code>OrderClientExe</code>, <em>Клиентская рабочая станция 2</em> с <code>ATMClientExe</code>) и устройство <em>Принтер</em>.</li>
      </ul>

      <h3>2. Построение в Rational XDE (Тема 5.2) — распределённые Web-системы</h3>
      <p>Создание: контекстное меню модели <code>Add =&gt; Deployment</code>. Для Web-приложений особенно важна, т.к. показывает, на каком сервере работает компонент/Web-служба и как устроена многоуровневая архитектура (<em>логика БД / логика приложения / логика представления</em>).</p>
      <ul>
        <li><strong>Фактическая основа Toolbox:</strong> несмотря на обилие иконок, это всего 2 базовых элемента — <strong><code>Node</code></strong> (узел) и <strong><code>Node Instance</code></strong> (реализация узла), плюс связи <code>Deploy</code>, <code>Association</code> и <code>Communication Link</code>.</li>
        <li><strong>Стереотипы сетевых устройств</strong> (<code>Properties Window → Stereotype</code>):
          <ul>
            <li><code>Desktop</code> — ПК клиента и администратора;</li>
            <li><code>Laptop</code> — ПК руководителя;</li>
            <li><code>Tower</code> — серверы (напр. сервер IIS + .NET Framework и сервер БД);</li>
            <li><code>Hub</code> — внутренняя сеть предприятия (объединяет серверы и ПК сотрудников);</li>
            <li><code>Cloud</code> — сеть Интернет (между клиентом и сервером);</li>
            <li>другие: <code>Ethernet, FDDI, Modem, Fax, Mainframe, Mini Computer</code>.</li>
          </ul>
        </li>
      </ul>

      <h3>3. Порядок построения и важное сравнение</h3>
      <ol>
        <li>Определить физическую архитектуру и все узлы (<code>Processor/Node</code>) и периферию (<code>Device</code>).</li>
        <li>Настроить стереотипы (для наглядной топологии сети).</li>
        <li>Разместить процессы / развёртываемые компоненты на нужных узлах.</li>
        <li>Провести соединения (<code>Connection / Association / Communication Link</code>) и указать характеристики (ЦП, память, канал).</li>
      </ol>
      <div class="t-mem"><strong>💡 Не перепутай!</strong> <strong><code>Deployment</code></strong> = <em>физическое «железо», сеть, узлы и где запущены процессы</em>. <strong><code>Component</code></strong> = <em>программные модули, файлы (<code>.h/.cpp/.dll</code>) и зависимости между ними</em>.</div>
    `,

    13: `
      <div class="t-def"><strong>Диаграмма Statechart (состояний)</strong> — динамическая UML-диаграмма, предназначенная для изучения <strong>дискретных состояний отдельного объекта</strong> и условий переходов между ними при получении событий. Основана на теории конечных автоматов (любую сложную машину можно разложить на простые автоматы). Помогает выявить пропущенные состояния, неоднозначные переходы и неполные сценарии.</div>

      <h3>1. Базовые элементы и правила в Rational Rose (Тема 6.1)</h3>
      <p>Кроме обычных способов создания, <code>Statechart</code> можно построить прямо из <strong>контекстного меню рассматриваемого класса</strong>.</p>
      <ul>
        <li><strong><code>Start State</code></strong> — точка начала работы (закрашенный чёрный круг).</li>
        <li><strong><code>State</code></strong> — устойчивое состояние/ситуация или ожидание события (прямоугольник со скруглёнными углами).</li>
        <li><strong><code>State Transition</code></strong> — стрелка перехода (подписывается именем события, условием и действием).</li>
        <li><strong><code>End State</code></strong> — окончание работы (круг с точкой внутри). <strong>Правило:</strong> направление перехода может быть установлено <strong>только В <code>End State</code></strong> (выходить из него нельзя), но ограничений на <em>количество</em> самих <code>End State</code> и входящих переходов нет!</li>
      </ul>
      <div class="t-note"><strong>Ключевое отличие из лекции (Действие vs Сообщение):</strong><br>• <strong>Действие</strong> (<code>Specification → Actions → Insert</code>) осуществляется <em>самим классом</em>, т.е. вызывается его собственный метод (напр. <code>do/ Создан в двух экземплярах</code>).<br>• <strong>Посылка сообщения</strong> направлена на объект <em>другого класса</em> и вызывает метод того класса.</div>
      <div class="t-ex"><strong>Пример из Rose (рис. 6.1 — документ/товар):</strong> <em>Начало</em> → <code>Создан кладовщиком при получении товара</code> (<code>do/ Создан в двух экземплярах</code>) → развилка: <em>«Передан бухгалтеру»</em> → <code>У бухгалтера</code> → <em>Конец</em> | <em>«Передан снабженцу»</em> → <code>У снабженца</code> → <em>Конец</em>.</div>

      <h3>2. Расширенные возможности Rational XDE (Тема 6.2)</h3>
      <p>Создание: <code>Add =&gt; Statechart</code>. В .NET любую программу можно рассматривать через главный объект, поэтому Statechart применяют даже для описания состояний <em>приложения в целом</em> (напр. виртуальный магазин: старт по запросу главной страницы → <code>Ожидание выбора пользователя</code> → <code>Просмотр каталога</code> / <code>Регистрация</code>).</p>
      <ul>
        <li><strong>Условие перехода (<code>Guard Condition</code>):</strong> <code>Collections → Outgoing Transition → Guard Condition</code>, напр. <code>StateTime &gt; 10 min</code> (автоматический переход в <code>Final State</code>).</li>
        <li><strong>Триггеры/сообщения (<code>Triggers</code>):</strong> <code>Collections → Triggers → Name</code>, напр. <code>OnUserRegister</code>, <code>OnShowCatalog</code>.</li>
        <li><strong><code>Self Transition</code>:</strong> переход состояния на самого себя (напр. <code>OnChangeView</code> внутри «Просмотр каталога»).</li>
      </ul>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Доп. инструмент XDE</th><th>Точное назначение</th></tr></thead>
          <tbody>
            <tr><td><strong><code>Shallow History (H)</code></strong></td><td>Неглубокая история: восстановить последнее состояние <em>последнего (верхнего)</em> уровня вложенности.</td></tr>
            <tr><td><strong><code>Deep History (H*)</code></strong></td><td>Глубокая история: восстановить последнее состояние <em>любого</em> уровня вложенности <em>(в тексте лекции опечатка в скобках «неглубокая», но пояснение однозначно описывает глубокую историю!).</em></td></tr>
            <tr><td><strong><code>Submachine State</code></strong></td><td>Элемент, содержащий вложенные состояния.</td></tr>
            <tr><td><strong><code>Stub State</code></strong></td><td>Состояние-заглушка: показывает наличие скрытых вложенных состояний, куда направлен переход.</td></tr>
            <tr><td><strong><code>Concurrent State</code></strong></td><td>Параллельные состояния (по умолчанию создаёт 2 параллельные области).</td></tr>
            <tr><td><strong><code>Junction Point</code></strong></td><td>Точка объединения нескольких переходов из разных состояний.</td></tr>
            <tr><td><strong><code>Choice Point</code></strong></td><td>Точка выбора: отсюда расходятся несколько переходов в разные состояния.</td></tr>
            <tr><td><strong><code>Synchronization</code></strong></td><td>Соединяет несколько переходов — выход не происходит, пока не завершатся <em>все</em> входящие состояния.</td></tr>
            <tr><td><strong><code>Synch State</code></strong></td><td>Состояние синхронизации между двумя параллельными процессами.</td></tr>
          </tbody>
        </table>
      </div>
      <div class="t-mem"><strong>💡 Отличие от Activity:</strong> <strong><code>Statechart</code></strong> = <em>состояния одного объекта и реакция на события</em> (конечный автомат). <strong><code>Activity</code></strong> = <em>последовательность действий процесса/алгоритма</em>.</div>
    `,

    14: `
      <div class="t-def"><strong>Диаграмма Activity (деятельности)</strong> — разновидность диаграммы состояний, предназначенная для описания <strong>потока работ, последовательности действий, ветвлений и параллелизма</strong> внутри процесса или алгоритма. По смыслу близка к блок-схеме, но использует нотацию UML.</div>

      <h3>1. Главное отличие от Statechart и применение по стадиям ЖЦ</h3>
      <ul>
        <li><code>Activity</code> характеризует <strong>действия</strong> (последовательность шагов процесса), а <code>Statechart</code> — <strong>статичные дискретные состояния</strong> объекта.</li>
        <li><strong>Применяется на всех стадиях разработки (Тема 6.2):</strong>
          <ol>
            <li><em>до начала работ</em> — важные рабочие процессы предметной области (структура и динамика бизнеса);</li>
            <li><em>на этапе требований</em> — описание процессов и событий выявленных прецедентов;</li>
            <li><em>в фазах анализа и проектирования</em> — моделирование алгоритмов операций объектов.</li>
          </ol>
        </li>
      </ul>

      <h3>2. Базовые элементы и правила (Тема 6.1)</h3>
      <ul>
        <li><strong><code>Start State</code> / <code>End State</code></strong> (Initial / Final) — начало и завершение потока.</li>
        <li><strong><code>Activity</code> (действие)</strong> — выполнение непосредственного действия; <strong><code>State</code></strong> — ожидание какого-либо события.</li>
        <li><strong><code>State Transition</code> (переход)</strong> — допустимы все <strong>4 комбинации</strong>: <code>Action-Action</code>, <code>State-State</code>, <code>State-Action</code>, <code>Action-State</code>.</li>
        <li><strong>Правило уникальности переходов:</strong> между двумя состояниями/действиями возможно несколько переходов, но каждый уникален (реакция на конкретное сообщение) — <strong>нельзя создать несколько переходов между ними с одним и тем же сообщением!</strong></li>
        <li><strong><code>Swimlanes</code> (плавательные дорожки)</strong> — <em>уникальный инструмент диаграммы Activity!</em> Разделяют диаграмму на области ответственности подразделений/ролей/объектов (напр. <em>Покупатель | Система | Работник склада</em>).</li>
        <li><strong><code>Decision</code> (решение, ромб)</strong> — аналог операторов <code>if</code> или <code>case</code>; может иметь 2+ выходов (обычно булевы выражения).</li>
        <li><strong><code>Synchronization</code> (толстые горизонтальные/вертикальные черты)</strong> — разделение (<em>fork</em>) на независимо выполняемые параллельные действия и слияние (<em>join</em>): объект продолжает работу <strong>только после завершения ВСЕХ параллельных ветвей</strong>.</li>
      </ul>

      <h3>3. Особенности и дополнительные элементы Rational XDE (Тема 6.2)</h3>
      <p>Создание: <code>Add Diagram =&gt; Activity</code> (в модели появляется <code>Activity Graph</code>). Пример интернет-магазина (рис. 6.5): 3 дорожки (<em>Пользователь, Система, Работник склада</em>), ожидание подтверждения по e-mail с условием <code>[Wait &gt; 3 days]</code>, развилка <code>[Есть на складе] / Нет на складе</code> и параллельные ветви через <code>Synchronization</code>.</p>
      <ul>
        <li><strong><code>Object Flow State</code></strong> — промежуточное состояние объекта между входящей и исходящей деятельностью (показывает перевод объекта из состояния в состояние).</li>
        <li><strong><code>Subactivity State</code></strong> — вложенная деятельность (подраздел).</li>
        <li><strong><code>Sub State</code> / <code>Stub State</code></strong> — указывает, что внутри данного состояния есть скрытые вложенные состояния.</li>
        <li><strong><code>Proxy State</code></strong> — элемент для нестандартных случаев: отражает <em>ссылку на элемент другой модели</em>, чтобы не копировать его в текущую модель.</li>
      </ul>
      <div class="t-ex"><strong>Порядок построения:</strong> задать начало и конец → выделить дорожки (<code>Swimlanes</code>) → перечислить действия по дорожкам → соединить переходами → добавить ветвления (<code>Decision</code>) с условиями → отметить параллельные участки (<code>fork/join</code>).</div>
    `,

    15: `
      <div class="t-def"><strong>Диаграмма Sequence (последовательности)</strong> — динамическая диаграмма взаимодействия, отражающая <strong>обмен сообщениями между объектами ВО ВРЕМЕНИ</strong> (время читается <strong>сверху вниз</strong>). Позволяет точно определить клиентов, серверы, вызываемые операции и строгий порядок сообщений.</div>
      <p>В простейшем случае сообщение — это вызов метода класса; в более сложных сервер имеет очередь сообщений и обрабатывает их <strong>асинхронно</strong> (накапливает в очереди, если занят).</p>

      <h3>1. Элементы и параметры в Rational Rose (Тема 7.1)</h3>
      <p><strong>Основные значки:</strong> <code>Object</code> (экземпляр класса, можно указать стереотип, напр. кладовщик <code>«business worker»</code>, накладная и карточка товара <code>«business entity»</code>), <code>Message</code> (сообщение), <code>Message to self</code> (отправитель и получатель — один и тот же объект).</p>

      <div class="t-sub">а) Время жизни объекта — параметр Persistence (3 варианта)</div>
      <ul>
        <li><strong><code>Persistent</code></strong> — область видимости объекта <em>превышает</em> время его жизни.</li>
        <li><strong><code>Static</code></strong> — элемент существует <em>на всём протяжении работы программы</em>.</li>
        <li><strong><code>Transient</code></strong> — время жизни совпадает с областью видимости (<strong>значение по умолчанию</strong>).</li>
      </ul>

      <div class="t-sub">б) Порядок обмена сообщениями — Synchronization (все 7 вариантов!)</div>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Значение</th><th>Поведение клиента и сервера</th></tr></thead>
          <tbody>
            <tr><td><strong><code>Simple</code></strong></td><td>Простая посылка сообщения (без уточнения блокировки).</td></tr>
            <tr><td><strong><code>Synchronous</code></strong></td><td>Операция происходит, только когда клиент шлёт сообщение, а сервер может его принять.</td></tr>
            <tr><td><strong><code>Timeout</code></strong></td><td>Клиент отказывается от выдачи, если сервер не принял сообщение <em>в течение заданного времени</em>.</td></tr>
            <tr><td><strong><code>Balking</code></strong></td><td>Операция идёт, только если сервер готов принять сообщение <em>немедленно</em>, иначе клиент сразу отказывается.</td></tr>
            <tr><td><strong><code>Procedure Call</code></strong></td><td>Клиент вызывает процедуру сервера и <em>полностью передаёт ему управление</em>.</td></tr>
            <tr><td><strong><code>Return</code></strong></td><td>Возврат из процедуры.</td></tr>
            <tr><td><strong><code>Asynchronous</code></strong></td><td>Клиент выдаёт сообщение и, <em>не ожидая ответа сервера</em>, продолжает выполнение своего кода.</td></tr>
          </tbody>
        </table>
      </div>

      <div class="t-sub">в) Частота обмена — Frequency (2 варианта)</div>
      <p><strong><code>Periodic</code></strong> (с заданной периодичностью) и <strong><code>Aperiodic</code></strong> (нерегулярно).</p>

      <h3>2. Построение в Rational XDE (Тема 7.2)</h3>
      <p>Меню: <code>Add Diagram =&gt; Sequence</code>. Предлагает <strong>2 варианта</strong>:</p>
      <ul>
        <li><strong><code>Sequence: Instance</code></strong> — конкретные экземпляры объектов; линия жизни может явно указывать момент создания и уничтожения объекта.</li>
        <li><strong><code>Sequence: Role</code></strong> — <em>роли</em> без ссылки на конкретные классы (идеально для <strong>образцов/паттернов</strong>! Один класс может выполнять несколько ролей в разных прецедентах). Имя роли пишется с косой чертой <code>/</code>, через двоеточие <code>:</code> — класс, реализующий роль.</li>
      </ul>
      <p><strong>Инструменты Toolbox (рис. 7.4):</strong> <code>Lifeline Actor</code> (актор с линией жизни), <code>Lifeline</code> (программная роль/объект), <code>Message</code> (передача управления), <code>Self Message</code>, <code>Return Message</code> (пунктир возврата), <strong><code>Create</code></strong> (<em>созданный объект НЕ получает управления — фокус активности остаётся у отправителя!</em>), <code>Destroy</code> (крестик уничтожения), <code>Local Action</code>, <code>Global Action</code>.</p>
      <div class="t-ex"><strong>Пример из XDE (рис. 7.5 — регистрация):</strong> <em>Незарегистрированный пользователь</em> → <code>1: Регистрация</code> → <em>Окно регистрации</em> → <code>2: Submit</code> → <em>Управление регистрацией</em> → <code>3: Create</code> → <em>Данные покупателя</em> → <code>4: GetUserInformation</code> → возврат → <code>5: IsExist</code> (self) → <code>6: SetUserInformation</code> → <code>7: Destroy</code> → <code>8: MailForAdmin</code> (<em>асинхронно</em>, чтобы не ждать почтовый сервер!).</div>
      <div class="t-mem"><strong>💡 Ловушка «Balking vs Timeout»:</strong> <strong>B</strong>alking = «<strong>Б</strong>росает сразу» (если занят сейчас). <strong>T</strong>imeout = «<strong>Т</strong>ерпит время» (ждёт таймер и потом уходит).</div>
    `,

    16: `
      <div class="t-def"><strong>Диаграмма Collaboration (кооперации / сотрудничества)</strong> — второй тип UML-диаграмм взаимодействия. В отличие от Sequence здесь <strong>нет временной шкалы</strong>: диаграмма показывает <strong>наличие структурных связей между клиентами и серверами</strong> и маршруты передачи сообщений — это компактный <strong>«мгновенный снимок» системы</strong>.</div>

      <h3>1. Особенности и построение в Rational Rose (Тема 7.1)</h3>
      <ul>
        <li>Оптимальна для обзора взаимодействий <strong>сразу всех объектов</strong> (получается компактнее длинной Sequence).</li>
        <li><strong>Двусторонняя автоматическая связь с Sequence:</strong>
          <ul>
            <li>из открытой диаграммы <code>Sequence</code>: меню <strong><code>Browse =&gt; Create Collaboration diagram</code></strong> (также через значок <code>Interaction diagram → Collaboration</code>);</li>
            <li>если добавить новые объекты/связи на <code>Collaboration</code>, при переключении обратно в <code>Sequence</code> все изменения уже <strong>автоматически перенесены</strong>!</li>
          </ul>
        </li>
        <li><strong>4 основных инструмента:</strong> <code>Object</code> (объект с состоянием и поведением), <code>Object Link</code> (связь между объектами), <code>Link to Self</code> (обратная связь с самим собой), <code>Link Message</code> (связь с обязательной передачей сообщения).</li>
        <li><strong>Порядок сообщений:</strong> задаётся <em>нумерацией</em> (<code>1, 2, 3…</code>; вложенные вызовы — <code>1.1, 1.2…</code>). Все сообщения одного направления собираются вместе как подпись к одной стрелке.</li>
      </ul>

      <h3>2. Пять уровней области видимости (Link Specification, рис. 7.3)</h3>
      <p>Настраиваются отдельно для сервера (<code>Supplier visibility</code>) и клиента (<code>Client visibility</code>). При выборе значения на конце линии появляется квадратик с обозначением видимости:</p>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Значение</th><th>Смысл доступа к объекту</th></tr></thead>
          <tbody>
            <tr><td><strong><code>Unspecified</code></strong></td><td>Не определено (значение по умолчанию).</td></tr>
            <tr><td><strong><code>Field</code></strong></td><td>Объект включён в другой объект как поле класса.</td></tr>
            <tr><td><strong><code>Parameter</code></strong></td><td>Объект передаётся в качестве параметра операции другого объекта.</td></tr>
            <tr><td><strong><code>Local</code></strong></td><td>Объект локально определён в границах метода/другого объекта.</td></tr>
            <tr><td><strong><code>Global</code></strong></td><td>Объект глобален по отношению к другому объекту.</td></tr>
          </tbody>
        </table>
      </div>

      <h3>3. Важное ограничение Rational XDE (Тема 7.2)</h3>
      <div class="t-note"><strong>Rational XDE НЕ поддерживает диаграмму Collaboration как отдельный графический тип!</strong> В <code>Model Explorer</code> элемент <code>Collaboration</code> присутствует лишь как служебный контейнер реализации прецедента (главной и альтернативных последовательностей). Проектирование взаимодействий в XDE ведётся исключительно с помощью <code>Sequence: Instance</code> и <code>Sequence: Role</code>.</div>

      <h3>4. Сравнение Sequence и Collaboration (идеально для вывода на экзамене)</h3>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Критерий</th><th>Sequence</th><th>Collaboration</th></tr></thead>
          <tbody>
            <tr><td><strong>Главный вопрос</strong></td><td><em>В каком порядке и когда</em> идут сообщения?</td><td><em>Какие объекты связаны</em> и через какие связи общаются?</td></tr>
            <tr><td><strong>Ось времени</strong></td><td>Есть (сверху вниз)</td><td>Нет («мгновенный снимок»)</td></tr>
            <tr><td><strong>Порядок вызовов</strong></td><td>Позиция по вертикали</td><td>Нумерация сообщений (1, 1.1, 2…)</td></tr>
            <tr><td><strong>Поддержка в XDE</strong></td><td>Есть (<code>Instance</code> и <code>Role</code>)</td><td>Нет отдельной диаграммы</td></tr>
          </tbody>
        </table>
      </div>
    `,

    17: `
      <div class="t-def"><strong>Диаграмма Component (компонентов)</strong> — статическая UML-диаграмма, дающая <strong>физическое (реализационное) отражение модели</strong>: показывает организацию и взаимосвязи программных модулей (исходников, заголовков, библиотек, исполняемых файлов) и зависимости между ними на этапах компиляции и выполнения.</div>
      <p><em>Рекомендация из Тема 8.1:</em> для больших систем строить <code>Component</code> целесообразно, когда уже определены связи классов и наследование (хотя для практики можно начать с нескольких классов). Тесно связанные классы объединяют в <strong>библиотеки</strong>, чтобы минимизировать трудозатраты на разработку и сопровождение.</p>

      <h3>1. Rational Rose (Тема 8.1) — пример АТМ на Visual C++</h3>
      <p>Создание: меню <code>Browse =&gt; Component diagram</code> или кнопка на панели инструментов. В Visual C++ каждый класс имеет 2 файла — заголовочный (<code>.h</code>) и файл тела (<code>.cpp</code>):</p>
      <ul>
        <li><strong><code>Package specification</code> (прозрачный значок)</strong> — определение пакета / заголовочный файл <code>.h</code>.</li>
        <li><strong><code>Package body</code> (тёмный значок)</strong> — тело пакета / файл реализации <code>.cpp</code>.</li>
        <li><strong><code>Component</code></strong> — программный модуль (исходник, двоичный, <code>.exe</code>, динамическая библиотека DLL).</li>
        <li><strong><code>Package</code></strong> — объединяет группу компонентов.</li>
        <li><strong><code>Main program</code></strong> — главная программа.</li>
        <li><strong><code>Subprogram body</code></strong> — тело подпрограммы.</li>
        <li><strong><code>Task specification / Task body</code></strong> — независимые потоки в многопоточной системе.</li>
        <li><strong><code>Dependency</code> (пунктирная стрелка)</strong> — классы в компоненте-клиенте наследуют, содержат или используют классы компонента-сервера.</li>
      </ul>
      <div class="t-ex"><strong>Пример АТМ (рис. 8.1):</strong> для сборки <code>Client.exe</code> нужны заголовки <code>CardReader</code> и <code>CashDispenser</code>; для компиляции <code>CardReader</code> нужен <code>Screen</code>; каждый <code>.h</code> компилирует свой <code>.cpp</code> → затем собирается <code>Client.exe</code>.</div>

      <h3>2. Rational XDE (Тема 9.1) — .NET / C#</h3>
      <p>Создание: <code>Add Diagram =&gt; Component</code>. Поскольку <strong>.NET полностью объектно-ориентирован</strong> и в C# нет разделения на <code>.h/.cpp</code> и отдельных подпрограмм, набор инструментов сокращён до <strong>2 главных значков</strong>: <code>Component</code> и <code>Component Realization</code>. Также в Toolbox (рис. 9.1) есть:</p>
      <ul>
        <li><strong><code>Component</code></strong> — элемент реализации с чётко определённым интерфейсом (библиотека/программный файл).</li>
        <li><strong><code>Component Instance</code></strong> — экземпляр компонента.</li>
        <li><strong><code>Interface</code></strong> — список операций, через которые компоненты взаимодействуют.</li>
        <li><strong><code>Realization</code></strong> — реализация интерфейса компонентом.</li>
        <li><strong><code>Reside</code></strong> — отображает <em>принадлежность логического класса конкретному компоненту</em>.</li>
        <li><strong><code>Artifact</code>, <code>Dependency</code>, <code>Association</code>, <code>Derive</code>, <code>Implement</code></strong>.</li>
      </ul>

      <div class="t-mem"><strong>💡 Триада, которую нельзя путать:</strong> <strong><code>Class</code></strong> (логические классы и ОО-связи) → <strong><code>Component</code></strong> (программные модули/файлы/сборки и интерфейсы) → <strong><code>Deployment</code></strong> (железо, серверы, сеть и размещение).</div>
    `,

    18: `
      <div class="t-def"><strong>Диаграмма Class (классов)</strong> — <strong>главная статическая UML-диаграмма</strong>, описывающая внутреннюю структуру системы: классы, их атрибуты, операции и отношения между ними. На её основе строят иерархию классов, модели предметной области, анализа, БД, Web-приложений и генерируют исходный код.</div>

      <h3>1. Структура класса и видимость</h3>
      <p>Прямоугольник из 3 секций: <strong>Имя класса</strong> | <strong>Атрибуты</strong> (имя, тип, нач. значение) | <strong>Операции</strong> (имя, параметры, тип возврата). Модификаторы видимости: <code>+</code> public, <code>−</code> private, <code>#</code> protected, <code>~</code> package.</p>

      <h3>2. Особенности в Rational Rose (Тема 8.2)</h3>
      <ul>
        <li><strong>Контекстное меню класса:</strong> <code>Open Specifications</code>, <code>Sub Diagrams</code> (Activity/Statechart для класса), <code>New Attribute / Operation</code>, <code>Select in Browser</code>, <code>Relocate</code> (перенос в другой пакет), <code>Options</code>, <code>Format</code>.</li>
        <li><strong>Вкладка <code>General</code>:</strong> Name, Parent, Type, Stereotype, <strong>Export Control</strong> (<code>Public, Protected, Private, Implementation</code>), Documentation.</li>
        <li><strong>Вкладка <code>Detail</code>:</strong> <code>Multiplicity</code> (ожидаемое число объектов), <code>Space</code> (память), <code>Persistence</code> (Persistent/Transient), <strong><code>Concurrency</code></strong> (4 варианта: <em>Sequential, Guarded, Active, Synchronous</em>), <code>Abstract</code>, <code>Formal Arguments</code> (для параметризованных/шаблонных классов и утилит).</li>
        <li><strong><code>Components</code></strong> (ассоциированные компоненты), <strong><code>Attributes</code></strong> (хранение: <em>By Value, By Reference, Unspecified</em>; флаги <code>Static</code>, <code>Derived</code>, <code>Show inherited</code>), <strong><code>Operations</code></strong>, <strong><code>Relations</code></strong> (плюс <code>Visual Basic</code> и <code>COM</code> при импорте).</li>
      </ul>

      <h3>3. Особенности в Rational XDE (Тема 9.2)</h3>
      <ul>
        <li><strong><code>Window =&gt; New Horizontal Tab</code></strong> — одновременный просмотр графической диаграммы и генерируемого C#-кода (рис. 9.3).</li>
        <li>Два меню добавления: <code>Add UML</code> и <strong><code>Add C-Sharp</code></strong> (<code>Property</code> → создаёт скрытое поле <code>Associated Field</code> + методы <code>Get/Set</code>; вложенные классы, интерфейсы, структуры, перечисления и <em>делегаты</em>).</li>
        <li><strong><code>Collection Editor</code></strong> — редактирование списочных свойств класса (атрибуты, операции, связи).</li>
        <li>Доп. элементы: <strong><code>Signal</code></strong> (асинхронное сообщение без ожидания ответа) и <strong><code>Enumeration</code></strong> (перечисление констант).</li>
      </ul>

      <h3>4. ВСЕ виды связей между классами (выучить обозначение + смысл!)</h3>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Связь</th><th>Обозначение</th><th>Смысл и влияние на генерируемый код</th></tr></thead>
          <tbody>
            <tr><td><strong><code>Association</code></strong></td><td>Сплошная линия</td><td>Структурная связь объектов. <em>Нюанс XDE (C#):</em> ненаправленная ассоциация не влияет на код (неясно, какой класс первичен).</td></tr>
            <tr><td><strong><code>Unidirectional / Directed Association</code></strong></td><td>Сплошная + открытая стрелка</td><td>Направленная навигация: класс-источник включает переменную/ссылку на целевой класс (по значению или по ссылке). В Rose настраивается в <code>Role A/B General &amp; Detail</code> (<code>Export Control, Multiplicity, Navigable, Aggregate, Static, Friend, Key/qualifier</code>).</td></tr>
            <tr><td><strong><code>Aggregation</code></strong></td><td>Сплошная + <strong>пустой ромб</strong> у целого</td><td>Отношение «целое — часть» (слабое владение): часть может существовать независимо от целого (напр. <em>Университет — Студент</em>).</td></tr>
            <tr><td><strong><code>Composition</code></strong></td><td>Сплошная + <strong>закрашенный ромб</strong> у целого</td><td>Сильное «целое — часть»: часть принадлежит целому и не живёт без него (напр. <em>Заказ — ПозицияЗаказа</em>).</td></tr>
            <tr><td><strong><code>Generalization</code></strong></td><td>Сплошная + <strong>пустой треугольник</strong></td><td>Наследование: потомок наследует и расширяет/переопределяет свойства родителя (создаётся код наследования).</td></tr>
            <tr><td><strong><code>Realization</code></strong></td><td>Пунктир + <strong>пустой треугольник</strong></td><td>Реализация интерфейса (в UML/XDE). <em>Нюанс Rose (Тема 8.3):</em> обозначает реализацию на основе параметризованного класса (шаблона).</td></tr>
            <tr><td><strong><code>Dependency</code></strong></td><td>Пунктир + открытая стрелка</td><td>Временное использование (передача параметром, вызов операции). В Rose C++ добавляет <code>#include</code>; в XDE C# на код не влияет.</td></tr>
            <tr><td><strong><code>Association class</code></strong></td><td>Класс, прицепленный пунктиром к связи</td><td>Хранит дополнительные атрибуты самой связи; напрямую в генерируемом коде не отражается.</td></tr>
          </tbody>
        </table>
      </div>
      <p><strong>Дополнительные связи Rational XDE (Тема 9.2):</strong> <strong><code>Bind</code></strong> (замещение параметров шаблона класса), <strong><code>Usage</code></strong> (один элемент требует наличия другого), <strong><code>Friend Permission</code></strong> (доступ к содержимому класса), <strong><code>Abstraction</code></strong> (одно понятие на разных уровнях абстракции), <strong><code>Instantiate</code></strong> (особый случай другого элемента).</p>
      <div class="t-mem"><strong>💡 Золотое правило рисунка:</strong> <strong>Ромб</strong> всегда со стороны <em>ЦЕЛОГО</em>! <strong>Треугольник</strong> всегда со стороны <em>РОДИТЕЛЯ / ИНТЕРФЕЙСА</em>! Кратность: <code>1</code>, <code>0..1</code>, <code>*</code> (или <code>n</code>), <code>1..*</code>. В Rose (рис. 8.13) главнейшая пара на практике: <code>Unidirectional association</code> и <code>Generalization</code>.</div>
    `,

    19: `
      <div class="t-def"><strong>Шаблон (паттерн)</strong> — повторяющееся типовое решение проблемы в ОО-анализе и проектировании, фиксирующее задачу, условия возникновения, принцип решения и последствия. Позволяет быстрее принимать решения, говорить в команде на общем языке и заранее видеть компромиссы.</div>

      <h3>1. Пять категорий паттернов по уровню детализации и абстракции (Тема 10.1)</h3>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Категория</th><th>Уровень / назначение</th><th>Примеры из лекции</th></tr></thead>
          <tbody>
            <tr><td><strong>1. Архитектурные</strong> (<em>Architectural</em>)</td><td>Фундаментальные схемы структуризации <strong>системы и подсистем</strong> (не классов!). Обобщённая форма, не зависят от области.</td><td><code>GRASP</code> (упомянут в лекции), <em>Layers, Pipes &amp; Filters, Repository</em></td></tr>
            <tr><td><strong>2. Проектирования</strong> (<em>Design</em>)</td><td>Уточнение структуры подсистем/компонентов и взаимодействия классов. Не зависят от языка, но реализация зависит от области.</td><td><strong><code>GoF</code> (23 паттерна)</strong>: Фасад, Наблюдатель…</td></tr>
            <tr><td><strong>3. Анализа</strong> (<em>Analysis</em>)</td><td>Общая организация моделирования в одной или нескольких предметных областях (термины бизнеса).</td><td>Бизнес-моделирование <strong><code>ARIS</code></strong></td></tr>
            <tr><td><strong>4. Тестирования</strong> (<em>Test</em>)</td><td>Общая организация (стратегии/схемы) тестирования ПО: чёрный/белый ящик, классы, система.</td><td>Работы <em>М. Гранда</em>, <strong><code>IBM Test Studio</code></strong></td></tr>
            <tr><td><strong>5. Реализации</strong> (<em>Implementation</em>)</td><td>Компоненты и элементы при написании кода (организация, оптимизация, устойчивость кода, GUI).</td><td>Шаблоны проектов в IDE</td></tr>
          </tbody>
        </table>
      </div>

      <h3>2. Назначение архитектурных шаблонов и 3 классических типа</h3>
      <p><strong>Архитектурный шаблон</strong> (Тема 10.1) — множество предварительно определённых подсистем со спецификацией их ответственности, правил и базовых принципов установления отношений между ними. Выбирается с учётом изменяемости, производительности, надёжности и развёртывания.</p>
      <div class="t-grid">
        <div class="t-card">
          <h4>1. Слои (Layers)</h4>
          <p><strong>Суть:</strong> представление, прикладная логика и доступ к данным разделены по ответственности.<br><strong>+</strong> легко менять и тестировать слои по отдельности.<br><strong>−</strong> добавляет промежуточные вызовы и требует строгого соблюдения правил зависимостей между слоями.</p>
        </div>
        <div class="t-card">
          <h4>2. Каналы и фильтры (Pipes &amp; Filters)</h4>
          <p><strong>Суть:</strong> данные проходят цепочку независимых преобразований (напр. файл каталога: <em>разбор → проверка → загрузка</em>).<br><strong>+</strong> этапы легко заменять и повторно использовать при согласованных форматах.<br><strong>−</strong> сквозная обработка ошибок и общего состояния требует отдельного решения.</p>
        </div>
        <div class="t-card">
          <h4>3. Репозиторий (Repository)</h4>
          <p><strong>Суть:</strong> несколько независимых компонентов обмениваются данными через общее хранилище с согласованной схемой.<br><strong>+</strong> облегчает совместное использование и согласованность данных.<br><strong>−</strong> делает все компоненты зависимыми от схемы и доступности хранилища.</p>
        </div>
      </div>
    `,

    20: `
      <div class="t-def"><strong>Унифицированный процесс (UP)</strong> задаёт <em>организацию разработки и эволюцию архитектуры по итерациям</em>, а <strong>архитектурный шаблон</strong> даёт <em>схему устройства самой системы</em>. Вместе они воплощают принцип архитектуроцентричности UP.</div>

      <h3>Как архитектурные шаблоны работают на каждой из 4 фаз UP / RUP</h3>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Фаза UP / RUP</th><th>Работа с архитектурным шаблоном</th><th>Результат</th></tr></thead>
          <tbody>
            <tr>
              <td><strong>1. Начальная (Inception)</strong></td>
              <td>Уточняют границы, ключевые сценарии, ограничения и нефункциональные факторы (нагрузка, интеграции).</td>
              <td>Контекст для будущего выбора шаблона.</td>
            </tr>
            <tr>
              <td><strong>2. Разработка (Elaboration)</strong><br><span class="t-good">★ ключевая фаза!</span></td>
              <td>Выбирают (или комбинируют) архитектурные шаблоны, выделяют компоненты и интерфейсы. Собирают <strong>архитектурный прототип</strong> для критических сценариев и проверяют нагрузку/интеграции/риски.</td>
              <td>Проверенная и стабилизированная базовая архитектура.</td>
            </tr>
            <tr>
              <td><strong>3. Конструирование (Construction)</strong></td>
              <td>Реализуют все оставшиеся сценарии поверх уже проверенного архитектурного каркаса.</td>
              <td>Целостный готовый продукт без ломки архитектуры.</td>
            </tr>
            <tr>
              <td><strong>4. Ввод в действие (Transition)</strong></td>
              <td>Проверяют, как выбранная архитектура держит реальную промышленную эксплуатацию.</td>
              <td>Подтверждённая устойчивость и производительность.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="t-ex"><strong>Сквозной пример (книжный магазин):</strong> сначала нужен заказ через сайт, позже — через мобильное приложение. Выбирают шаблон <strong>«Слои» (Layers)</strong> — оба интерфейса вызывают общий сервис заказа. Уже в <em>первой архитектурной итерации (Elaboration)</em> проверяют сквозной путь от UI до сохранения заказа и моделируют <em>недоступность оплаты</em>: результат уточняет границы слоя интеграции и обработку повторных запросов.</div>
      <div class="t-mem"><strong>💡 Главная мысль вывода:</strong> шаблон и варианты использования уточняются <strong>совместно</strong>! Сценарии и ограничения определяют выбор архитектурного шаблона, а шаблон задаёт рамки реализации последующих итераций.</div>
    `,

    21: `
      <div class="t-def"><strong>Шаблон проектирования (Design Pattern)</strong> — типовое проверенное решение повторяющейся задачи устройства классов и объектов внутри подсистемы. Фиксирует участников, их обязанности, отношения и взаимодействия. Самый известный каталог — <strong>GoF («Банда четырёх»: Э. Гамма, Р. Хелм, Р. Джонсон, Дж. Влиссидес) — 23 паттерна</strong>.</div>
      <p>Паттерны GoF <strong>не зависят от языка реализации</strong>, но их конкретная реализация зависит от прикладной области.</p>

      <h3>Три основные группы паттернов проектирования GoF</h3>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Группа</th><th>Назначение</th><th>Ключевые примеры</th></tr></thead>
          <tbody>
            <tr>
              <td><strong>1. Порождающие</strong><br>(<em>Creational</em>)</td>
              <td>Управляют созданием объектов и уменьшают зависимость клиентского кода от конкретных классов.</td>
              <td><em>Фабричный метод (Factory Method), Абстрактная фабрика (Abstract Factory), Строитель (Builder)</em>, Прототип, Одиночка.</td>
            </tr>
            <tr>
              <td><strong>2. Структурные</strong><br>(<em>Structural</em>)</td>
              <td>Описывают способы объединения классов и объектов в более крупные и гибкие структуры.</td>
              <td><em>Адаптер (Adapter), Компоновщик (Composite), <strong>Фасад (Facade)</strong></em>, Декоратор, Мост, Прокси, Приспособленец.</td>
            </tr>
            <tr>
              <td><strong>3. Поведенческие</strong><br>(<em>Behavioral</em>)</td>
              <td>Распределяют обязанности и описывают алгоритмы и взаимодействия (обмен сообщениями) между объектами.</td>
              <td><em>Стратегия (Strategy), Команда (Command), <strong>Наблюдатель (Observer)</strong></em>, Состояние, Итератор, Посредник.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3>Связь с нотацией UML (Тема 10.2)</h3>
      <ul>
        <li>В UML паттерн проектирования представляется как <strong>параметризованная кооперация</strong>: рисуется <strong>пунктирный эллипс</strong>, а в его правый верхний угол встроен <strong>пунктирный прямоугольник</strong> со списком параметров кооперации (ролей классов).</li>
        <li><strong>Конкретизация (связывание):</strong> при применении паттерна параметры заменяются реальными классами подсистемы; каждая пунктирная линия связывания помечается <em>именем параметра (ролью)</em> соответствующего класса.</li>
        <li><strong>Дополнительные диаграммы:</strong> статическую структуру участников уточняет <strong>диаграмма классов (Class)</strong>, а порядок вызовов и особенности динамики — <strong>диаграмма последовательности (Sequence)</strong>.</li>
      </ul>
      <div class="t-mem"><strong>💡 Не путай авторов:</strong> <strong>«Три амиго»</strong> (Буч, Рамбо, Якобсон) = язык <strong>UML</strong>. <strong>«Банда четырёх»</strong> (Гамма, Хелм, Джонсон, Влиссидес) = <strong>23 паттерна GoF</strong>.</div>
    `,

    22: `
      <div class="t-def">В классическом описании шаблона проектирования GoF (§1.1) выделяются <strong>четыре обязательных элемента</strong>, без которых паттерн считается описанным неполно.</div>

      <h3>Четыре элемента шаблона проектирования</h3>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>№</th><th>Элемент</th><th>Что содержит</th><th>Пример («Наблюдатель»)</th></tr></thead>
          <tbody>
            <tr><td><strong>1</strong></td><td><strong>Имя (Name)</strong></td><td>Короткий выразительный идентификатор, позволяющий точно ссылаться на решение в обсуждении проекта.</td><td>«Наблюдатель» (<em>Observer</em>)</td></tr>
            <tr><td><strong>2</strong></td><td><strong>Проблема (Problem)</strong></td><td>Контекст, повторяющаяся задача и условия/ограничения, при которых уместно применить паттерн.</td><td>Нужно оповещать несколько зависимых объектов об изменении состояния одного без жёсткой связности.</td></tr>
            <tr><td><strong>3</strong></td><td><strong>Решение (Solution)</strong></td><td>Абстрактный состав ролей участников, их обязанности, связи и способ взаимодействия (не готовый кусок кода!).</td><td>Субъект хранит список подписок и вызывает общий метод <code>update()</code> интерфейса наблюдателей.</td></tr>
            <tr><td><strong>4</strong></td><td><strong>Последствия (Consequences)</strong></td><td><strong>Выгоды и цена (компромиссы):</strong> влияние на гибкость, число классов, сложность сопровождения, память и быстродействие.</td><td><strong>+</strong> динамическая подписка без правки субъекта; <strong>−</strong> частые уведомления и необходимость контроля порядка.</td></tr>
          </tbody>
        </table>
      </div>

      <h3>Возможности, предоставляемые шаблонами проектирования</h3>
      <ol>
        <li><strong>Повторное использование проверенного проектного опыта</strong> — экономия времени и меньше ошибок архитектуры.</li>
        <li><strong>Согласование решений на едином языке</strong> — слово «Фасад» или «Наблюдатель» сразу понимает вся команда.</li>
        <li><strong>Документирование причин выбора</strong> конкретного варианта устройства подсистемы.</li>
        <li><strong>Осознанное сравнение альтернатив и компромиссов</strong> (по «Последствиям») ещё до написания кода, повышение гибкости и сопровождаемости ПС.</li>
      </ol>
      <div class="t-mem"><strong>💡 Мнемоника «И-П-Р-П»:</strong> <strong>И</strong>мя → <strong>П</strong>роблема → <strong>Р</strong>ешение → <strong>П</strong>оследствия. Чаще всего на экзамене забывают именно <em>4-й пункт (Последствия)</em> — проговори его обязательно!</div>
    `,

    23: `
      <div class="t-def"><strong>Шаблон «Фасад» (Facade)</strong> — <em>структурный</em> паттерн проектирования GoF, предназначенный для замены нескольких разнотипных интерфейсов доступа к определённой подсистеме <strong>единым унифицированным (упрощённым) интерфейсом</strong>.</div>

      <h3>1. Обозначение в нотации UML (Тема 10.3, рис. 10.2)</h3>
      <p>Параметризованная кооперация (пунктирный эллипс + блок параметров) содержит <strong>4 параметра</strong>:</p>
      <ul>
        <li><strong><code>IFacade</code></strong> — упрощённый интерфейс, через который клиент обращается к подсистеме (кратность <code>1</code>);</li>
        <li><strong><code>Facade</code></strong> — конкретный класс фасада, реализующий <code>IFacade</code> и координирующий внутренние вызовы;</li>
        <li><strong><code>IConcreteClass</code></strong> — интерфейсы внутренних классов подсистемы (кратность <code>1..*</code>);</li>
        <li><strong><code>ConcreteClass</code></strong> — конкретные классы подсистемы, реализующие <code>IConcreteClass</code>.</li>
      </ul>
      <div class="t-note"><strong>Важное предупреждение из Тема 10.3:</strong> пунктирная линия со стрелкой в форме треугольника (между <code>Facade → IFacade</code> и <code>ConcreteClass → IConcreteClass</code>) обозначает отношение <strong>РЕАЛИЗАЦИИ интерфейса</strong> (<em>не путать с отношением обобщения/наследования классов!</em>).</div>

      <h3>2. Пример из лекции: работа с адресом сотрудника</h3>
      <ul>
        <li><strong>До применения (рис. 10.3):</strong> 2 класса — <code>Адрес</code> и <code>IАдрес</code> (8 операций: <code>задатьУлицу(), задатьДом(), задатьКорпус(), задатьКвартиру(), прочитатьУлицу(), прочитатьДом(), прочитатьКорпус(), прочитатьКвартиру()</code> с ID сотрудника). Клиент должен сам вызывать цепочку в правильном порядке — неудобно и опасно ошибками!</li>
        <li><strong>После применения (рис. 10.4):</strong> 4 класса — добавляются <code>IФасад</code> и <code>Фасад</code> всего с <strong>2 простыми операциями</strong>: <code>задатьАдрес()</code> и <code>прочитатьАдрес()</code> (аргумент — ID сотрудника).</li>
        <li><strong>Динамика (диаграмма Sequence, рис. 10.5):</strong> клиент вызывает <code>задатьАдрес()</code> на <code>:Фасад</code> → тот внутри себя последовательно вызывает <code>задатьУлицу → задатьДом → задатьКорпус → задатьКвартиру</code> на объекте <code>:Адрес</code>.</li>
      </ul>

      <h3>3. Преимущества (и важная оговорка)</h3>
      <ul>
        <li><strong>простота доступа</strong> — вместо сложной последовательности вызовов клиент использует одну понятную операцию;</li>
        <li><strong>уменьшение зависимости клиента</strong> от внутренней структуры подсистемы;</li>
        <li><strong>независимость представления объектов</strong> от запросов клиентов;</li>
        <li><strong>локализация изменений:</strong> при смене формата адреса или замене базы данных правки вносятся <strong>только в реализацию класса <code>Фасад</code></strong>!</li>
      </ul>
      <p><em>Оговорка:</em> «Фасад» <strong>не обязан жёстко запрещать</strong> прямой доступ к внутренним классам — он даёт удобную точку входа для типовых сценариев.</p>
    `,

    24: `
      <div class="t-def"><strong>Шаблон «Наблюдатель» (Observer)</strong> — <em>поведенческий</em> паттерн проектирования GoF, предназначенный для <strong>контроля изменений состояния одного объекта (субъекта)</strong> и автоматической <strong>передачи информации об этом изменении множеству зависимых клиентов (наблюдателей)</strong>.</div>

      <h3>1. Обозначение в нотации UML (Тема 10.4, рис. 10.6)</h3>
      <p>Параметризованная кооперация с <strong>4 параметрами</strong> и кратностью <strong><code>1</code> (Subject) → <code>1..*</code> (Observer)</strong>:</p>
      <ul>
        <li><strong><code>Subject</code></strong> — абстрактный класс субъекта (хранит список подписок, добавляет/удаляет наблюдателей, инициирует рассылку);</li>
        <li><strong><code>ConcreteSubject</code></strong> — конкретный субъект (хранит изменяемое состояние);</li>
        <li><strong><code>Observer</code></strong> — абстрактный класс (или интерфейс) наблюдателя с методом обновления (напр. <code>update()</code>);</li>
        <li><strong><code>ConcreteObserver</code></strong> — конкретный наблюдатель, обновляющий своё состояние/представление при получении уведомления.</li>
      </ul>
      <div class="t-note"><strong>Различие в UML с рис. 10.2 (Фасад):</strong> на рис. 10.6 <code>Subject</code> и <code>Observer</code> — абстрактные классы, поэтому стрелки с треугольником от конкретных классов обозначают отношение <strong>обобщения (наследования)</strong>. Если же <code>Observer</code> оформлен как интерфейс, используется <em>пунктирная линия</em> реализации!</div>

      <h3>2. Цикл работы и пример из лекции (рис. 10.7)</h3>
      <p><strong>Последовательность:</strong> (1) наблюдатель регистрируется у субъекта → (2) состояние субъекта меняется → (3) субъект проходит по списку подписчиков и отправляет уведомление → (4) каждый наблюдатель обновляет свои данные/отображение.</p>
      <div class="t-ex"><strong>Пример (5 классов):</strong> абстрактный субъект <code>ТаблицаБД</code> → конкретный <strong><code>ТаблицаMSAccess</code></strong>. Абстрактный наблюдатель <code>Диаграмма</code> → конкретные <strong><code>КруговаяДиаграмма</code></strong> и <strong><code>СтолбиковаяДиаграмма</code></strong>. При изменении записи в таблице <code>ТаблицаMSAccess</code> информирует абстрактного наблюдателя, а тот перерисовывает обе диаграммы.</div>

      <h3>3. Преимущества и компромисс</h3>
      <ul>
        <li><strong>упрощение взаимодействия</strong> между субъектом и множеством объектов;</li>
        <li><strong>независимое изменение</strong> реализации субъекта и наблюдателей;</li>
        <li><strong>динамическое добавление и удаление</strong> любого числа наблюдателей <strong>никак не влияет на реализацию класса субъекта</strong> (слабая связность).</li>
        <li><span class="t-bad">Недостаток (компромисс):</span> при большом числе наблюдателей уведомления могут идти слишком часто и требовать контроля порядка обновления.</li>
      </ul>

      <div class="t-mem"><strong>💡 Фасад vs Наблюдатель в 1 строке:</strong> <em>Фасад</em> = <strong>Структурный</strong>, упрощает вход (N → 1 интерфейс), реализация. <em>Наблюдатель</em> = <strong>Поведенческий</strong>, рассылает изменения (1 → N подписчиков), подписка/уведомление.</div>
    `,

    25: `
      <div class="t-def"><strong>Паттерн-ориентированное проектирование</strong> — системный подход к созданию архитектуры и классов на основе осознанного выбора, адаптации и проверки проверенных шаблонов под реальные требования (а не «добавление паттернов ради моды»).</div>

      <h3>Пять шагов проектирования (конспект стр. 25, GoF §§1.7–1.8)</h3>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Шаг</th><th>Что делаем</th><th>Результат / проверка</th></tr></thead>
          <tbody>
            <tr><td><strong>1. Уточнить требования, ограничения и сценарии</strong></td><td>Выявляем повторяющиеся задачи и <em>точки ожидаемых изменений</em> (что может меняться или расширяться в будущем).</td><td>Список сценариев и точек изменчивости.</td></tr>
            <tr><td><strong>2. Определить уровень задачи</strong></td><td>Решаем, где проблема: на уровне <em>всей системы</em> (архитектурный шаблон: Layers, Repository…) или <em>внутри подсистемы/классов</em> (паттерн GoF).</td><td>Выбран уровень абстракции (не путать уровни!).</td></tr>
            <tr><td><strong>3. Сравнить кандидатов по применимости и последствиям</strong></td><td>Оцениваем выгоду и цену: лишние классы, гибкость, удобство тестирования, влияние на производительность и память.</td><td>Обоснованный выбор лучшего кандидата (или отказ от лишнего паттерна).</td></tr>
            <tr><td><strong>4. Конкретизировать роли выбранного шаблона</strong></td><td>Назначаем роли реальным классам, описываем интерфейсы, связи и обмен сообщениями.</td><td><strong>Диаграмма Class</strong> (структура) + <strong>диаграмма Sequence</strong> (ключевые сценарии).</td></tr>
            <tr><td><strong>5. Интегрировать, реализовать и проверить</strong></td><td>Встраиваем решение в остальную архитектуру, реализуем в итерации, гоняем тесты (вкл. <em>исключения</em>), уточняем детали.</td><td>Проверенный код + <strong>задокументированные причины выбора</strong>.</td></tr>
          </tbody>
        </table>
      </div>

      <div class="t-ex"><strong>Сквозной пример («Стратегия» для способов оплаты):</strong><br>
      1) <em>Требование:</em> сейчас карта, позже добавятся электронный кошелёк и счёт.<br>
      2) <em>Уровень:</em> внутри подсистемы заказов (паттерн проектирования GoF).<br>
      3) <em>Сравнение:</em> вместо разрастающегося <code>if/else</code> выбираем <strong>«Стратегию» (Strategy)</strong> (цена — один доп. интерфейс).<br>
      4) <em>UML:</em> класс оформления заказа хранит ссылку на интерфейс оплаты; конкретные стратегии реализуют его; на Sequence проверяем сценарий оплаты.<br>
      5) <em>Тесты:</em> новый способ оплаты подключается без правки расчёта суммы заказа, ошибки каждой стратегии обрабатываются согласованно.</div>
      <div class="t-mem"><strong>💡 Главный антипаттерн:</strong> если задача решается простым классом и изменений не ожидается — <em>не вводи</em> сложный шаблон! Шаблон всегда оправдан точкой изменения или повторяющейся проблемой.</div>
    `
  };

  if (window.EXAM_DATA) {
    window.EXAM_DATA.forEach(item => {
      if (DEEP[item.id]) item.theory = DEEP[item.id];
    });
  }
})();