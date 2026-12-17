<!-- lecture-v2 -->
bank: symmetry
language: ua
# Симетрія

## reflection | Відображення

### mirror-pair | Як знайти дзеркальну пару
Layout: board
Row: rule
Row: diagram | check

:::definition rule | Дзеркальне відображення
Від точки йдемо до дзеркала **під прямим кутом**, а потім на стільки ж далі, по той бік.
:::

:::figure diagram
Labels: match
Alt: Вертикальна лінія дзеркала проходить посередині. Крапка ліворуч і її образ праворуч лежать на одній горизонталі за дві клітинки від лінії. Крапка на дзеркалі залишається на місці.
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 168">
  <path d="M40 36 H280 M40 68 H280 M40 100 H280 M40 132 H280 M64 36 V132 M96 36 V132 M128 36 V132 M192 36 V132 M224 36 V132 M256 36 V132" stroke="#8f9eae" stroke-width="1" stroke-opacity="0.55" fill="none"/>
  <path d="M160 32 V140" stroke="#14805e" stroke-width="3"/>
  <text x="160" y="21" text-anchor="middle" fill="currentColor" font-size="16">дзеркало</text>
  <circle cx="96" cy="68" r="6" fill="#2463d4"/>
  <g data-part="measure">
    <path d="M103 68 H217 M148 68 V80 H160" fill="none" stroke="#bd6515" stroke-width="2"/>
    <circle cx="224" cy="68" r="6" fill="#b33b49"/>
    <text x="96" y="157" text-anchor="middle" fill="currentColor" font-size="16">точка</text>
    <text x="224" y="157" text-anchor="middle" fill="currentColor" font-size="16">образ</text>
  </g>
  <g data-part="fixed">
    <circle cx="160" cy="100" r="7" fill="#14805e" stroke="currentColor" stroke-width="1"/>
  </g>
</svg>
```
:::

:::text check
Точка на дзеркалі залишається на місці.
:::

#### start | Стаємо перед дзеркалом
> Уяви, що на папері є пряма, яка працює як дзеркало. Точку, яку ми побачимо по той бік, назвемо її образом.
Show: rule, diagram

#### count | Дві клітинки з кожного боку
> Від синьої точки йдемо просто до лінії, під прямим кутом. Тут до дзеркала дві клітинки. У тому самому напрямку відлічуємо ще дві й ставимо образ.
Show: rule, diagram
Draw: diagram.measure

#### fixed | Точка на дзеркалі
> А зелена точка вже на дзеркалі. До нього відстань нуль, тому образ збігається із самою точкою.
Show: rule, diagram, check
Draw: diagram.measure, diagram.fixed

### slanted-mirror | Під яким кутом іти до дзеркала
Layout: board
Row: diagram | rule, result

:::figure diagram
Labels: match
Alt: Дві точки з'єднані через середину на нахиленому дзеркалі під прямим кутом. Третя точка так само віддалена від дзеркала, але зміщена уздовж нього.
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 196">
  <path d="M50 174 L250 24" fill="none" stroke="#14805e" stroke-width="3"/>
  <circle cx="121.2" cy="60.6" r="6" fill="#2463d4"/>
  <g data-part="pair">
    <path d="M121.2 60.6 L178.8 137.4 M142.8 89.4 L152.4 82.2 L159.6 91.8" stroke="#bd6515" fill="none" stroke-width="2.5"/>
    <circle cx="178.8" cy="137.4" r="6" fill="#b33b49"/>
  </g>
  <g data-part="shifted">
    <path d="M178.8 137.4 L234.8 95.4" fill="none" stroke="#8f9eae" stroke-width="2"/>
    <circle cx="234.8" cy="95.4" r="7" fill="none" stroke="currentColor" stroke-width="2"/>
  </g>
</svg>
```
:::

:::text rule
Дзеркало ділить відрізок між точкою та її образом **навпіл** і перетинає його **під прямим кутом**.
:::

:::text result
Style: wash
Потрібні обидві ознаки.
:::

#### tilt | Дзеркало може бути похилим
> У попередньому прикладі ми йшли вздовж рядка. Тут дзеркало нахилене. Приклади уявний кутик аркуша одним краєм до дзеркала. Другий край підкаже, як прокласти шлях навпростець.
Show: diagram

#### both | Середина і прямий кут
> З'єднай точку з образом. Дзеркало перетинає цей відрізок посередині, а кутик між відрізком і дзеркалом прямий. Так можна перевірити пару або знайти за нею саме дзеркало.
Show: diagram, rule
Draw: diagram.pair

#### compare | Що дає сама відстань
> Кружечок без заливки так само віддалений від дзеркала, але зміщений уздовж нього. З'єднання із синьою точкою пішло б навскіс. Тому перевіряємо і середину, і кут.
Show: diagram, rule, result
Draw: diagram.pair, diagram.shifted

### fold-shape | Віддзеркалюємо фігуру й шукаємо її вісь
Layout: board
Row: rule
Row: diagram | check

:::definition rule | Вісь симетрії
Якщо під час згину по прямій обидві частини фігури повністю збігаються, ця пряма — її вісь симетрії.
:::

:::figure diagram
Labels: match
Alt: Дві вершини лівої половини змія переходять на відповідні місця праворуч, а дві вершини на вертикальній осі залишаються. Горизонтальний згин між верхньою та нижньою вершинами залишив би бічні вершини без пари.
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 190">
  <path d="M160 10 V174" stroke="#14805e" stroke-width="3"/>
  <path d="M160 24 L100 69 L116 93 L160 158" stroke="#2463d4" fill="none" stroke-width="4" stroke-linejoin="round"/>
  <g data-part="completion">
    <path d="M160 24 L220 69 L204 93 L160 158" stroke="#b33b49" fill="none" stroke-width="4" stroke-linejoin="round"/>
    <path d="M105 69 H215 M121 93 H199" stroke="#8f9eae" stroke-width="1.5"/>
    <circle cx="160" cy="24" r="4" fill="#14805e"/><circle cx="160" cy="158" r="4" fill="#14805e"/>
  </g>
  <g data-part="test">
    <path d="M70 91 H95 M106 91 H130 M141 91 H165 M176 91 H200 M211 91 H235 M246 91 H256" stroke="#bd6515" stroke-width="2"/>
  </g>
</svg>
```
:::

:::text check
Перевіряємо кожну вершину, кожен виступ і все, що намальовано всередині.
:::

#### outline | Починаємо з половини змія
> Хочемо домалювати паперового змія. Позначаємо всі кутики контуру. Два з них лежать на лінії згину й залишаться на своїх місцях.
Show: diagram

#### complete | Добудовуємо контур
> Знаходимо образ кожного кутика, тоді з'єднуємо відповідні точки в тому самому порядку. Так можна віддзеркалити й відрізок, якщо побудувати образи обох його кінців.
Show: diagram, rule
Draw: diagram.completion

#### whole | Пробуємо іншу лінію згину
> Перевірмо горизонтальну лінію між верхівкою та низом. Верхівка попаде на низ, а крайні бічні кутики не матимуть відповідних кутиків. Для осі потрібно, щоб збіглася вся фігура.
Show: diagram, rule, check
Draw: diagram.completion, diagram.test

### count-axes | Як перевірити кілька можливих осей
Layout: board
Row: diagram | shapes, circle

:::figure diagram
Labels: match
Alt: У широкого прямокутника проведено вертикальну й горизонтальну осі через середину. Діагональ показана для перевірки. В окружності три різні прямі проходять через центр.
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 220">
  <rect x="32" y="17" width="122" height="68" fill="none" stroke="currentColor" stroke-width="3"/>
  <g data-part="rectangle">
    <path d="M93 8 V94 M19 51 H167" stroke="#14805e" stroke-width="2.5"/>
    <path d="M32 85 L154 17" stroke="#bd6515" stroke-width="2"/>
  </g>
  <g data-part="round">
    <circle cx="228" cy="157" r="46" fill="none" stroke="currentColor" stroke-width="3"/>
    <path d="M173 157 H283 M228 102 V212 M189 196 L267 118" stroke="#14805e" stroke-width="2.5"/>
    <circle cx="228" cy="157" r="4" fill="currentColor"/>
  </g>
</svg>
```
:::

:::text shapes
Прямокутник із нерівними сусідніми сторонами має дві осі. Квадрат має ще дві — діагоналі.
:::

:::text circle
Будь-яка пряма через центр кола є його віссю симетрії.
:::

#### compare | Сторони прямокутника
> У широкого прямокутника довгі сторони зверху й знизу. Короткі — зліва й справа. Що буде з довгою стороною, якщо зігнути фігуру по лінії від одного кута до протилежного?
Show: diagram

#### rectangles | Середні лінії й діагоналі
> По діагоналі сусідні сторони мали б накластися, а їхні довжини різні. Підходять дві лінії через середину, паралельні сторонам. У квадрата всі сторони рівні, і обидві діагоналі теж підходять.
Show: diagram, shapes
Draw: diagram.rectangle

#### round | Прямі через центр кола
> У колі можна змінювати нахил згину як завгодно, якщо він проходить через центр. При відображенні по такій прямій центр стоїть на місці, а кожна точка краю лишається на тій самій відстані від нього.
Show: diagram, shapes, circle
Draw: diagram.rectangle, diagram.round

## rotation | Поворот

### pivot | Центр, напрямок і частина оберту
Layout: board
Row: rule
Row: diagram | check

:::definition rule | Поворот
Щоб повернути фігуру, задаємо **центр**, **напрямок** і **частину оберту**.
:::

:::figure diagram
Labels: match
Alt: Від центра до початкової точки праворуч і до її образу внизу проведено рівні радіуси. Дуга показує чверть оберту за годинниковою стрілкою. Ще одна чверть веде ліворуч від центра.
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 198">
  <circle cx="160" cy="91" r="61" stroke="#8f9eae" stroke-width="1.5" fill="none"/>
  <path d="M160 91 H221" stroke="#2463d4" stroke-width="3"/>
  <circle cx="160" cy="91" r="5" fill="currentColor"/><circle cx="221" cy="91" r="6" fill="#2463d4"/>
  <g data-part="quarter">
    <path d="M221 91 A61 61 0 0 1 160 152 M170 155 L160 152 L168 145" stroke="#b33b49" fill="none" stroke-width="3"/>
    <path d="M160 91 V152" stroke="#b33b49" stroke-width="2"/>
    <circle cx="160" cy="152" r="6" fill="#b33b49"/>
  </g>
  <g data-part="half">
    <path d="M160 152 A61 61 0 0 1 99 91 M96 101 L99 91 L106 99 M99 91 H160" stroke="#bd6515" fill="none" stroke-width="3"/>
    <circle cx="99" cy="91" r="6" fill="#bd6515"/>
  </g>
</svg>
```
:::

:::text check
Центр стоїть на місці. Відстань від точки до центра зберігається.
:::

#### center | Точка обертається навколо центра
> Уяви, що синя точка — на кінці стрілки годинника. Коли стрілка рухається, її вісь посередині стоїть на місці. Кінець стрілки їде по колу.
Show: rule, diagram

#### quarter | Чверть оберту за стрілкою
> Починаємо праворуч, як від цифри три на годиннику. Чверть оберту за годинниковою стрілкою веде вниз, до місця цифри шість. Якби напрямок був протилежний, ми пішли б угору.
Show: rule, diagram, check
Draw: diagram.quarter

#### half | Половина оберту
> Ще чверть у тому самому напрямку, і ми ліворуч від центра. Для половини оберту обидва напрямки ведуть в одне місце. Центр лежить посередині між початковою та кінцевою точками.
Show: rule, diagram, check
Draw: diagram.quarter, diagram.half

### marked-turn | Повертаємо фігуру разом із міткою
Layout: board
Row: diagram | method, result

:::figure diagram
Labels: match
Alt: Ліворуч стрілка вгору, мітка праворуч від її середини. Праворуч результат чверті оберту за годинниковою стрілкою навколо середини. Стрілка спрямована праворуч, мітка під її серединою.
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 334 178">
  <path d="M79 53 L60 77 H72 V119 H86 V77 H98 Z" fill="none" stroke="#2463d4" stroke-width="3" stroke-linejoin="round"/>
  <circle cx="111" cy="92" r="6" fill="#bd6515"/>
  <circle cx="79" cy="92" r="4" fill="currentColor"/>
  <g data-part="new-arrow">
    <path d="M287 92 L263 73 V85 H221 V99 H263 V111 Z" fill="none" stroke="#2463d4" stroke-width="3" stroke-linejoin="round"/>
    <path d="M137 92 H190 M182 85 L190 92 L182 99" fill="none" stroke="#8f9eae" stroke-width="2"/>
    <circle cx="248" cy="92" r="4" fill="currentColor"/>
  </g>
  <g data-part="new-mark">
    <path d="M248 99 V117" stroke="#bd6515" stroke-width="2"/>
    <circle cx="248" cy="124" r="6" fill="#bd6515"/>
  </g>
</svg>
```
:::

:::text method
Відстежуємо і кінчик стрілки, і мітку. Обидва рухаються навколо того самого центра.
:::

:::text result
Style: wash
Чверть оберту за годинниковою стрілкою. Кінчик іде праворуч, мітка — вниз.
:::

#### identify | Вибираємо дві помітні точки
> На картці є стрілка й мітка збоку. Спочатку знайди їх щодо чорного центра. Кінчик угорі, а мітка праворуч.
Show: diagram, method

#### arrow | Стрілка повертає праворуч
> Уяви циферблат навколо чорної точки. Кінчик рухається з місця цифри дванадцять до місця цифри три. Разом із ним повертається вся стрілка.
Show: diagram, method
Draw: diagram.new-arrow

#### dot | Мітка опиняється внизу
> Тепер застосуй те саме до мітки. Вона починала праворуч, тому її чверть оберту веде вниз. Поворот змінює положення усіх деталей відносно напрямків на аркуші.
Show: diagram, method, result
Draw: diagram.new-arrow, diagram.new-mark

### rotate-match | Коли фігура збігається сама із собою
Layout: board
Row: diagram | rule, test

:::figure diagram
Labels: match
Alt: Широкий прямокутник і його високе положення після чверті оберту мають спільний центр. Після половини оберту контур збігається. Одна мітка зліва вгорі переходить у порожнє місце справа внизу.
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 194">
  <rect x="77" y="52" width="166" height="90" fill="none" stroke="currentColor" stroke-width="3"/>
  <circle cx="160" cy="97" r="4" fill="currentColor"/>
  <g data-part="quarter">
    <rect x="115" y="14" width="90" height="166" fill="none" stroke="#bd6515" stroke-width="2.5"/>
  </g>
  <g data-part="mark">
    <circle cx="100" cy="71" r="7" fill="#2463d4"/>
    <path d="M107 74 L213 120" stroke="#8f9eae" stroke-width="1.5"/>
    <circle cx="220" cy="123" r="7" fill="none" stroke="#b33b49" stroke-width="2.5"/>
  </g>
</svg>
```
:::

:::text rule
Поворотна симетрія є тоді, коли після повороту **менше ніж на повний оберт** уся фігура збігається з початковою.
:::

:::text test
Для половини оберту шукаємо кожній мітці однакову пару по інший бік центра.
:::

#### predict | Перевіряємо оберт навколо середини
> Розглянь широкий прямокутник. Спочатку перевіримо чверть оберту, а тоді половину. Чи опиниться контур на тих самих лініях?
Show: diagram, rule

#### compare | Чверть і половина дають різні результати
> Після чверті прямокутник стане високим. Контури розходяться. Після половини оберту верхня сторона стане нижньою, ліва правою, і контур збігатиметься із собою.
Show: diagram, rule
Draw: diagram.quarter

#### mark | Додаємо мітку й повторюємо перевірку
> Тепер намалюй одну мітку вгорі зліва. Після половини оберту вона опиниться внизу справа, де спочатку порожньо. Для збігу всього рисунка потрібна така сама мітка в тому місці.
Show: diagram, rule, test
Draw: diagram.mark

## symmetry-combinations | Поєднання й візерунки

### compare-moves | Як розрізнити відображення і поворот
Layout: board
Row: diagram | check

:::figure diagram
Labels: match
Alt: Початкова картка має трикутник угорі й мітку в лівому верхньому кутку. Відображення у вертикальній прямій тримає трикутник угорі й міняє бік мітки. Після половини оберту трикутник і мітка внизу.
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 370 172">
  <rect x="16" y="40" width="96" height="96" fill="none" stroke="currentColor" stroke-width="2"/>
  <path d="M64 55 L54 74 H74 Z" fill="none" stroke="#2463d4" stroke-width="3"/>
  <circle cx="36" cy="60" r="5" fill="#bd6515"/>
  <text x="64" y="27" text-anchor="middle" fill="currentColor" font-size="16">початок</text>
  <g data-part="reflection">
    <path d="M125 31 V143" stroke="#14805e" stroke-width="2"/>
    <rect x="138" y="40" width="96" height="96" fill="none" stroke="currentColor" stroke-width="2"/>
    <path d="M186 55 L176 74 H196 Z" fill="none" stroke="#2463d4" stroke-width="3"/>
    <circle cx="214" cy="60" r="5" fill="#bd6515"/>
    <text x="186" y="27" text-anchor="middle" fill="currentColor" font-size="16">дзеркало</text>
  </g>
  <g data-part="rotation">
    <rect x="260" y="40" width="96" height="96" fill="none" stroke="currentColor" stroke-width="2"/>
    <path d="M308 121 L298 102 H318 Z" fill="none" stroke="#2463d4" stroke-width="3"/>
    <circle cx="336" cy="116" r="5" fill="#bd6515"/>
    <circle cx="308" cy="88" r="3" fill="currentColor"/>
    <text x="308" y="27" text-anchor="middle" fill="currentColor" font-size="16">пів оберту</text>
  </g>
</svg>
```
:::

:::text check
Style: wash
Порівнюй контур, напрямок, розташування і колір деталей.
:::

#### start | Помічаємо деталі картки
> На квадратній картці є два орієнтири. Трикутник стоїть посередині вгорі, а кругла мітка — у верхньому куті зліва. Простежимо за кожним.
Show: diagram

#### mirror | Відображення змінює бік
> У вертикальному дзеркалі висота кожної точки зберігається. Кругла мітка переходить у верхній правий кут нового квадрата. Трикутник лишається вгорі й спрямований угору.
Show: diagram
Draw: diagram.reflection

#### turn | Половина оберту змінює і бік, і висоту
> Повернімо картку навколо її середини на половину оберту. Тепер обидві деталі внизу. Однаковий квадратний контур приховує різницю, яку відразу видно по мітках.
Show: diagram, check
Draw: diagram.reflection, diagram.rotation

### order-mirrors | Переносимо результат у наступний крок
Layout: board
Row: diagram | method, undo

:::figure diagram
Labels: match
Alt: Дві паралельні зелені лінії позначають дзеркала. Стартова точка лівіше обох. Якщо почати з лівого дзеркала, після двох відображень точка опиниться праворуч. Якщо почати з правого, вона опиниться ще далі ліворуч.
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 190">
  <path d="M170 30 V173 M225 30 V173" stroke="#14805e" stroke-width="3"/>
  <text x="170" y="19" text-anchor="middle" fill="currentColor" font-size="16">ліве</text>
  <text x="225" y="19" text-anchor="middle" fill="currentColor" font-size="16">праве</text>
  <circle cx="135" cy="70" r="6" fill="#2463d4"/>
  <circle cx="135" cy="131" r="6" fill="#2463d4"/>
  <g data-part="left-first">
    <path d="M142 70 H199 M191 65 L199 70 L191 75 M211 70 H238 M230 65 L238 70 L230 75" fill="none" stroke="#bd6515" stroke-width="2.5"/>
    <circle cx="205" cy="70" r="5" fill="currentColor"/><circle cx="245" cy="70" r="6" fill="#b33b49"/>
  </g>
  <g data-part="right-first">
    <path d="M142 131 H309 M301 126 L309 131 L301 136 M315 137 V154 H25 V138 M20 146 L25 138 L30 146" fill="none" stroke="#bd6515" stroke-width="2.5"/>
    <circle cx="315" cy="131" r="5" fill="currentColor"/><circle cx="25" cy="131" r="6" fill="#b33b49"/>
  </g>
</svg>
```
:::

:::text method
Познач проміжне місце. Другий рух починай саме з нього.
:::

:::text undo
Щоб повернутися знайомим шляхом, скасовуй рухи від останнього до першого.
:::

#### two | Дві однакові початкові позиції
> На рисунку два приклади на різних рядках. Початкові точки стоять однаково щодо двох дзеркал. У верхньому рядку почнемо з лівого, у нижньому — з правого.
Show: diagram, method

#### left | Спочатку ліве дзеркало
> Спершу переносимо верхню точку по той бік лівого дзеркала. Вона опиняється між дзеркалами. Друге відображення беремо від цього нового місця, і точка опиняється праворуч від обох ліній.
Show: diagram, method
Draw: diagram.left-first

#### right | Спочатку праве дзеркало
> На нижньому рядку перший рух веде далеко вправо. Тепер відбиваємо нову точку від лівого дзеркала й отримуємо інший результат. Якщо треба скасувати пройдений шлях, спочатку скасовуємо останній рух.
Show: diagram, method, undo
Draw: diagram.left-first, diagram.right-first

### unfold-paper | Де з'являться отвори після розгортання
Layout: board
Row: diagram | rule, check

:::figure diagram
Labels: match
Alt: На квадраті показано вертикальний і горизонтальний згини. Отвір на вертикальному згині залишається на тій самій лінії після одного розгортання. Після другого він має одну пару через горизонтальний згин.
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 184">
  <rect x="88" y="20" width="144" height="144" fill="none" stroke="currentColor" stroke-width="2.5"/>
  <path d="M160 20 V164 M88 92 H232" stroke="#14805e" stroke-width="2.5"/>
  <circle cx="160" cy="54" r="7" fill="#2463d4" stroke="currentColor" stroke-width="1"/>
  <g data-part="same-fold">
    <circle cx="160" cy="54" r="13" fill="none" stroke="#bd6515" stroke-width="2"/>
  </g>
  <g data-part="second-fold">
    <circle cx="160" cy="130" r="7" fill="#b33b49" stroke="currentColor" stroke-width="1"/>
  </g>
</svg>
```
:::

:::text rule
Розгортаємо згини по одному, починаючи з останнього. Кожен згин працює як дзеркало.
:::

:::text check
Отвір на лінії згину відображається в те саме місце. Рахуємо різні місця отворів.
:::

#### folded | Один прокол біля двох згинів
> Ми склали аркуш удвоє по горизонталі, а потім по вертикалі. Прокол припав на сам вертикальний згин. Подивімося, що буде, якщо розгорнути аркуш по черзі.
Show: diagram, rule

#### vertical | На вертикальному згині місце зберігається
> Першою розгортаємо вертикаль. Прокол лежить на її лінії, тому дзеркальна пара припадає на те саме місце. Поки що на рисунку видно одне місце.
Show: diagram, rule
Draw: diagram.same-fold

#### horizontal | Через горизонтальний згин додається пара
> Тепер розгортаємо горизонталь. Отвір лежить вище цієї лінії, тому з'являється пара на такій самій відстані нижче. Два згини в цьому прикладі дають два різні місця.
Show: diagram, rule, check
Draw: diagram.same-fold, diagram.second-fold

### finish-pattern | Добудовуємо узор за двома правилами
Layout: board
Row: diagram | method, task

:::figure diagram
Labels: match
Alt: На сітці п'ять на п'ять дві зелені осі перетинаються в центрі. Від синьої мітки у верхній лівій зоні добудовано її пари справа вгорі, зліва внизу та справа внизу. Та сама відстань уздовж рядка й стовпчика зберігається для відповідних пар.
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 201">
  <path d="M70 20 H230 V180 H70 Z M70 52 H230 M70 84 H230 M70 116 H230 M70 148 H230 M102 20 V180 M134 20 V180 M166 20 V180 M198 20 V180" fill="none" stroke="#8f9eae" stroke-width="1"/>
  <path d="M150 12 V189 M61 100 H239" stroke="#14805e" stroke-width="2.5"/>
  <path d="M86 29 L93 36 L86 43 L79 36 Z" fill="#2463d4"/>
  <g data-part="first">
    <path d="M214 29 L221 36 L214 43 L207 36 Z M86 157 L93 164 L86 171 L79 164 Z" fill="#2463d4"/>
  </g>
  <g data-part="last">
    <path d="M214 157 L221 164 L214 171 L207 164 Z" fill="#2463d4"/>
    <circle cx="214" cy="164" r="11" stroke="#bd6515" fill="none" stroke-width="2"/>
  </g>
</svg>
```
:::

:::text method
Перевір обидва правила для кожної нової мітки. Якщо потрібне місце вже зайняте такою самою міткою, вдруге її не додавай.
:::

:::text task
Style: wash
Спробуй із новою міткою на вертикальній осі, вище від середини. Яке місце ще знадобиться для двох осей?
:::

#### start | Візерунок має збігатися за двома осями
> Є квадратна сітка з двома дзеркальними лініями. Починаємо з синього ромбика. Хочемо додати лише ті ромбики, які потрібні для збігу при згині по кожній лінії.
Show: diagram

#### first | Перші дві дзеркальні пари
> Вертикаль вимагає мітку праворуч угорі. Горизонталь вимагає мітку ліворуч унизу. Зробімо ще одну перевірку. Чи мають нові ромбики пари відносно обох ліній?
Show: diagram, method
Draw: diagram.first

#### complete | Перевіряємо кожну нову мітку
> Обидві нові мітки вимагають той самий ромбик праворуч унизу. Додаємо його один раз. Для вимоги з чвертю оберту діємо так само, тільки замість згину щоразу повертаємо мітку. Тепер спробуй нову мітку на зеленій вертикалі.
Show: diagram, method, task
Draw: diagram.first, diagram.last
