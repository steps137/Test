---
title: "Симетрія · Початкова школа"
format: "adaptive-cards-v6"
subject: "Математика"
topic: "Симметрия"
education_level: "Начальная школа"
---
# reflection | Відображення
## sym-fold-axis | 1
### Skill
reflection-axis | Перевіряти збіг фігури під час згинання відносно запропонованої прямої

### Question
Через середини верхньої та нижньої сторін прямокутника проведено пряму. Якщо зігнути папір по цій прямій, чи збігатимуться дві половини прямокутника?

### Options
a | Так, обидві половини збігатимуться повністю
b | Ні, такий згин суміщає половини лише у квадрата

### Answer
a
### Hint
Уявіть, куди потраплять кут і довга сторона однієї половини під час згинання.

### Theory
mirror
### Explanation
У прямокутника протилежні сторони рівні, а пряма проходить посередині ширини. Під час згинання ліва межа потрапить на праву; верхні й нижні краї сумістяться. Половини прямокутника збігатимуться повністю.

### Errors
b | Рівність сусідніх сторін не потрібна: згин проходить посередині ширини прямокутника й суміщає всі точки лівої та правої половин.

### Figures
[{"id":"fold","target":"question","description":"Прямокутник ширший, ніж вищий; пунктир проходить через середини верхньої та нижньої сторін.","shapes":[{"id":"rectangle","type":"polygon","color":"ink","dashed":false,"strokeWidth":2.5,"fill":"soft","points":[[15,30],[85,30],[85,70],[15,70]]},{"id":"axis","type":"line","color":"red","dashed":true,"strokeWidth":2.5,"from":[50,15],"to":[50,85]}]}]

## sym-point-image | 2
### Skill
reflected-point | Визначати положення точки під час відображення відносно прямої

### Question
Де опиниться відображення точки A відносно вертикальної прямої на малюнку?
### Options
a | На дві клітинки правіше від прямої й на одну нижче від O
b | На одну клітинку правіше від прямої й на дві вище від O
c | На дві клітинки правіше від прямої й на одну вище від O
d | На дві клітинки лівіше від прямої й на одну вище від O

### Answer
c
### Hint
Окремо перевірте, як змінюються бік і відстань до червоної прямої.

### Theory
mirror
### Explanation
Відображення переносить A на інший бік на дві клітинки, не змінюючи висоти. Воно буде на дві клітинки правіше від прямої й на одну клітинку вище від O.

### Errors
a | Під час відображення відносно вертикальної прямої висота точки зберігається.
b | Відстані по горизонталі та вертикалі не міняються місцями.
d | Це початкова точка, її ще не перенесено на інший бік прямої.

### Figures
[{"id":"point-q","target":"question","description":"Аркуш у клітинку: A на дві клітинки лівіше від вертикальної лінії й одну вище від O.","shapes":[{"id":"v0","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,20],"to":[20,80]},{"id":"v1","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[30,20],"to":[30,80]},{"id":"v2","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[40,20],"to":[40,80]},{"id":"v3","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[50,20],"to":[50,80]},{"id":"v4","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[60,20],"to":[60,80]},{"id":"v5","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[70,20],"to":[70,80]},{"id":"v6","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[80,20],"to":[80,80]},{"id":"h0","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,20],"to":[80,20]},{"id":"h1","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,30],"to":[80,30]},{"id":"h2","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,40],"to":[80,40]},{"id":"h3","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,50],"to":[80,50]},{"id":"h4","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,60],"to":[80,60]},{"id":"h5","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,70],"to":[80,70]},{"id":"h6","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,80],"to":[80,80]},{"id":"axis","type":"line","color":"red","dashed":true,"strokeWidth":2.5,"from":[50,15],"to":[50,85]},{"id":"a","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[30,60]},{"id":"o","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[50,50]},{"id":"an","type":"label","color":"ink","at":[26,66],"text":"A"},{"id":"on","type":"label","color":"ink","at":[55,44],"text":"O"}]},{"id":"point-e","target":"explanation","description":"Початкова точка A та її відображення A′ на тій самій висоті по різні боки вертикальної осі.","shapes":[{"id":"axis","type":"line","color":"red","dashed":true,"strokeWidth":2.5,"from":[50,15],"to":[50,85]},{"id":"a","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[30,60]},{"id":"ar","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[70,60]},{"id":"pair","type":"line","color":"muted","dashed":true,"strokeWidth":1,"from":[30,60],"to":[70,60]},{"id":"o","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[50,50]},{"id":"an","type":"label","color":"ink","at":[25,68],"text":"A"},{"id":"arn","type":"label","color":"ink","at":[75,68],"text":"A′"},{"id":"on","type":"label","color":"ink","at":[55,44],"text":"O"}]}]

## sym-on-axis | 1
### Skill
reflected-point | Визначати положення точки під час відображення відносно прямої

### Question
Точка лежить на прямій. Куди переміститься точка при відображенні відносно цієї прямої?
### Options
a | Перейде на інший бік прямої.
b | Залишиться на тому самому місці.

### Answer
b
### Hint
Порівняй відстань від цієї точки до прямої з відстанню від точки, що лежить збоку.

### Theory
mirror
### Explanation
Точка лежить на прямій, тому її відстань до неї дорівнює нулю. Відображена точка збігається з початковою. Точка залишиться на тому самому місці.

### Errors
a | Точка на прямій має нульову відстань до неї, тому іншої точки по той бік для неї не потрібно.

### Figures
[{"id":"view","target":"question","description":"Точка на червоній пунктирній прямій.","shapes":[{"id":"mirror","type":"line","from":[50,10],"to":[50,90],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"a","type":"point","at":[50,52]}]}]

## sym-half-shape | 2
### Skill
reflected-pattern | Відновлювати візерунок із клітинок під час відображення відносно прямої

### Question
Чим доповнити візерунок праворуч, щоб червона пряма стала його віссю симетрії?
### Options
a | Малюнок 1
b | Малюнок 2
c | Малюнок 3
d | Малюнок 4

### Answer
d
### Hint
Зіставляйте клітинки одного ряду за відстанню від лінії.

### Theory
mirror
### Explanation
Дві верхні клітинки мають отримати дві пари в тому самому верхньому ряду; нижня — одну пару в нижньому. Порожній стовпець порушив би відстані. Праворуч потрібні дві найближчі клітинки зверху й одна найближча знизу.

### Errors
a | Верх і низ за такого відображення не міняються місцями.
b | Нижня початкова клітинка залишиться без пари.
c | Пари мають починатися біля лінії, як і початкові клітинки.

### Figures
[{"id":"view","target":"question","description":"Два ряди клітинок і вертикальна лінія: ліворуч зверху зафарбовано дві клітинки біля лінії, знизу одну; праворуч порожньо.","shapes":[{"id":"gx-5","type":"line","from":[5,35],"to":[5,65],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-20","type":"line","from":[20,35],"to":[20,65],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-35","type":"line","from":[35,35],"to":[35,65],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-50","type":"line","from":[50,35],"to":[50,65],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-65","type":"line","from":[65,35],"to":[65,65],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-80","type":"line","from":[80,35],"to":[80,65],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-95","type":"line","from":[95,35],"to":[95,65],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-35","type":"line","from":[5,35],"to":[95,35],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-50","type":"line","from":[5,50],"to":[95,50],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-65","type":"line","from":[5,65],"to":[95,65],"color":"muted","strokeWidth":1,"dashed":false},{"id":"u1","type":"polygon","points":[[35,50],[50,50],[50,65],[35,65]],"fill":"blue","color":"blue"},{"id":"u2","type":"polygon","points":[[20,50],[35,50],[35,65],[20,65]],"fill":"blue","color":"blue"},{"id":"l1","type":"polygon","points":[[35,35],[50,35],[50,50],[35,50]],"fill":"blue","color":"blue"},{"id":"l","type":"line","from":[50,29],"to":[50,71],"color":"red","strokeWidth":2.5,"dashed":true}]},{"id":"choice-a","target":"option:a","description":"Праворуч від лінії найближчу клітинку зафарбовано зверху, дві найближчі — знизу.","shapes":[{"id":"gx-50","type":"line","from":[50,35],"to":[50,65],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-65","type":"line","from":[65,35],"to":[65,65],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-80","type":"line","from":[80,35],"to":[80,65],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-95","type":"line","from":[95,35],"to":[95,65],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-35","type":"line","from":[50,35],"to":[95,35],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-50","type":"line","from":[50,50],"to":[95,50],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-65","type":"line","from":[50,65],"to":[95,65],"color":"muted","strokeWidth":1,"dashed":false},{"id":"c0","type":"polygon","points":[[50,50],[65,50],[65,65],[50,65]],"color":"blue","strokeWidth":1,"fill":"blue"},{"id":"c1","type":"polygon","points":[[50,35],[65,35],[65,50],[50,50]],"color":"blue","strokeWidth":1,"fill":"blue"},{"id":"c2","type":"polygon","points":[[65,35],[80,35],[80,50],[65,50]],"color":"blue","strokeWidth":1,"fill":"blue"},{"id":"m","type":"line","from":[50,29],"to":[50,71],"color":"red","strokeWidth":2.5,"dashed":true}]},{"id":"choice-b","target":"option:b","description":"Праворуч від лінії зафарбовано лише дві найближчі верхні клітинки.","shapes":[{"id":"gx-50","type":"line","from":[50,35],"to":[50,65],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-65","type":"line","from":[65,35],"to":[65,65],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-80","type":"line","from":[80,35],"to":[80,65],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-95","type":"line","from":[95,35],"to":[95,65],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-35","type":"line","from":[50,35],"to":[95,35],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-50","type":"line","from":[50,50],"to":[95,50],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-65","type":"line","from":[50,65],"to":[95,65],"color":"muted","strokeWidth":1,"dashed":false},{"id":"c0","type":"polygon","points":[[50,50],[65,50],[65,65],[50,65]],"color":"blue","strokeWidth":1,"fill":"blue"},{"id":"c1","type":"polygon","points":[[65,50],[80,50],[80,65],[65,65]],"color":"blue","strokeWidth":1,"fill":"blue"},{"id":"m","type":"line","from":[50,29],"to":[50,71],"color":"red","strokeWidth":2.5,"dashed":true}]},{"id":"choice-c","target":"option:c","description":"Праворуч від лінії перший стовпець порожній. У другому зафарбовано обидві клітинки, у третьому — верхню.","shapes":[{"id":"gx-50","type":"line","from":[50,35],"to":[50,65],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-65","type":"line","from":[65,35],"to":[65,65],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-80","type":"line","from":[80,35],"to":[80,65],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-95","type":"line","from":[95,35],"to":[95,65],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-35","type":"line","from":[50,35],"to":[95,35],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-50","type":"line","from":[50,50],"to":[95,50],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-65","type":"line","from":[50,65],"to":[95,65],"color":"muted","strokeWidth":1,"dashed":false},{"id":"c0","type":"polygon","points":[[65,50],[80,50],[80,65],[65,65]],"color":"blue","strokeWidth":1,"fill":"blue"},{"id":"c1","type":"polygon","points":[[80,50],[95,50],[95,65],[80,65]],"color":"blue","strokeWidth":1,"fill":"blue"},{"id":"c2","type":"polygon","points":[[65,35],[80,35],[80,50],[65,50]],"color":"blue","strokeWidth":1,"fill":"blue"},{"id":"m","type":"line","from":[50,29],"to":[50,71],"color":"red","strokeWidth":2.5,"dashed":true}]},{"id":"choice-d","target":"option:d","description":"Праворуч від лінії зафарбовано дві найближчі верхні клітинки й найближчу нижню.","shapes":[{"id":"gx-50","type":"line","from":[50,35],"to":[50,65],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-65","type":"line","from":[65,35],"to":[65,65],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-80","type":"line","from":[80,35],"to":[80,65],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-95","type":"line","from":[95,35],"to":[95,65],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-35","type":"line","from":[50,35],"to":[95,35],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-50","type":"line","from":[50,50],"to":[95,50],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-65","type":"line","from":[50,65],"to":[95,65],"color":"muted","strokeWidth":1,"dashed":false},{"id":"c0","type":"polygon","points":[[50,50],[65,50],[65,65],[50,65]],"color":"blue","strokeWidth":1,"fill":"blue"},{"id":"c1","type":"polygon","points":[[65,50],[80,50],[80,65],[65,65]],"color":"blue","strokeWidth":1,"fill":"blue"},{"id":"c2","type":"polygon","points":[[50,35],[65,35],[65,50],[50,50]],"color":"blue","strokeWidth":1,"fill":"blue"},{"id":"m","type":"line","from":[50,29],"to":[50,71],"color":"red","strokeWidth":2.5,"dashed":true}]},{"id":"result","target":"explanation","description":"Обидві половини добудованого візерунка відносно вертикальної лінії.","shapes":[{"id":"gx-5","type":"line","from":[5,35],"to":[5,65],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-20","type":"line","from":[20,35],"to":[20,65],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-35","type":"line","from":[35,35],"to":[35,65],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-50","type":"line","from":[50,35],"to":[50,65],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-65","type":"line","from":[65,35],"to":[65,65],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-80","type":"line","from":[80,35],"to":[80,65],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-95","type":"line","from":[95,35],"to":[95,65],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-35","type":"line","from":[5,35],"to":[95,35],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-50","type":"line","from":[5,50],"to":[95,50],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-65","type":"line","from":[5,65],"to":[95,65],"color":"muted","strokeWidth":1,"dashed":false},{"id":"u1","type":"polygon","points":[[35,50],[50,50],[50,65],[35,65]],"fill":"blue","color":"blue"},{"id":"u2","type":"polygon","points":[[20,50],[35,50],[35,65],[20,65]],"fill":"blue","color":"blue"},{"id":"l1","type":"polygon","points":[[35,35],[50,35],[50,50],[35,50]],"fill":"blue","color":"blue"},{"id":"u1r","type":"reflect","source":"u1","axis":[[50,0],[50,100]]},{"id":"u2r","type":"reflect","source":"u2","axis":[[50,0],[50,100]]},{"id":"l1r","type":"reflect","source":"l1","axis":[[50,0],[50,100]]},{"id":"mirror","type":"line","from":[50,29],"to":[50,71],"color":"red","strokeWidth":2.5,"dashed":true}]}]

## sym-axis-count | 2
### Skill
rectangle-axes | Визначати число осей симетрії прямокутника, що не є квадратом

### Question
У паперового прямокутника довжина більша за ширину. Скільки прямих згину дають повний збіг двох його половин?

### Options
d | 0
a | 1
c | 2
b | 4

### Answer
c
### Hint
Перевірте згини через середини сторін і через протилежні кути.

### Theory
mirror
### Explanation
Згин уздовж середини довжини суміщає ліву та праву частини, уздовж середини ширини — верхню й нижню. Діагоналі не суміщають сторони різної довжини. Осей симетрії дві.

### Errors
a | Вісь є в обох напрямках через середини сторін.
b | Чотири осі є у квадрата; довжина й ширина тут різні.
d | Згини через середини протилежних сторін дають збіг.

### Figures
[{"id":"view","target":"question","description":"Прямокутник без позначок, ширина більша за висоту.","shapes":[{"id":"rect","type":"polygon","points":[[15,30],[85,30],[85,70],[15,70]]}]}]

## sym-false-axis | 2
### Skill
reflection-axis | Перевіряти збіг фігури під час згинання відносно запропонованої прямої

### Question
На малюнку прямокутник завширшки 6 клітинок і заввишки 3 клітинки. Олена вважає, що пунктирна діагональ — вісь симетрії. Чи має рацію Олена? Як це перевірити?

### Options
a | Ні. При згинанні по пунктиру сторона в 6 клітинок не збігатиметься зі стороною в 3 клітинки.
b | Так. Діагональ ділить прямокутник на дві частини однакової площі.
c | Так. Дві частини суміщаються при повороті на половину оберту.
d | Ні. Кінці діагоналі залишаються на місці при згинанні по ній.

### Answer
a
### Hint
За наявності осі мають збігатися всі частини фігури, а не лише сама лінія.

### Theory
mirror
### Explanation
Діагональ ділить прямокутник на рівні трикутники, але відображення відносно діагоналі намагалося б сумістити сторону 6 зі стороною 3. Вони не збігатимуться. Пунктир не є віссю симетрії.

### Errors
b | Дві частини мають рівні площі. Щоб діагональ була віссю симетрії, частини мають збігтися при згинанні по ній.
c | Половина оберту суміщає трикутники. Для перевірки осі потрібне згинання по діагоналі.
d | Кінці діагоналі лежать на лінії згину й тому залишаються на місці. За ними самими не можна визначити, чи збігатиметься весь прямокутник.

### Figures
[{"id":"diagonal","target":"question","description":"Прямокутник на сітці, 6 клітинок завширшки й 3 заввишки. Червоний пунктир сполучає нижній лівий і верхній правий кути.","shapes":[{"id":"gx-10","type":"line","from":[10,25],"to":[10,75],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-20","type":"line","from":[20,25],"to":[20,75],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-30","type":"line","from":[30,25],"to":[30,75],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-40","type":"line","from":[40,25],"to":[40,75],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-50","type":"line","from":[50,25],"to":[50,75],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-60","type":"line","from":[60,25],"to":[60,75],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-70","type":"line","from":[70,25],"to":[70,75],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-80","type":"line","from":[80,25],"to":[80,75],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-90","type":"line","from":[90,25],"to":[90,75],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-25","type":"line","from":[10,25],"to":[90,25],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-35","type":"line","from":[10,35],"to":[90,35],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-45","type":"line","from":[10,45],"to":[90,45],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-55","type":"line","from":[10,55],"to":[90,55],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-65","type":"line","from":[10,65],"to":[90,65],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-75","type":"line","from":[10,75],"to":[90,75],"color":"muted","strokeWidth":1,"dashed":false},{"id":"rect","type":"polygon","points":[[20,35],[80,35],[80,65],[20,65]],"color":"ink","strokeWidth":2.5,"fill":"none"},{"id":"diagonal","type":"line","from":[20,35],"to":[80,65],"color":"red","strokeWidth":2.5,"dashed":true}]}]

## sym-grid-match | 2
### Skill
reflected-pattern | Відновлювати візерунок із клітинок під час відображення відносно прямої

### Question
Ліворуч від вертикальної прямої стоять три однакові клітинки. Як розташована відображена фігура праворуч?
### Options
a | Дві клітинки одна над одною, третя зліва від нижньої
b | Дві клітинки одна над одною, третя справа від верхньої
c | Дві клітинки одна над одною, третя справа від нижньої
d | Три клітинки стоять в один вертикальний стовпчик

### Answer
c
### Hint
Окремо простежте висоту виступу та його бік.

### Theory
mirror
### Explanation
Нижній виступ залишається на нижньому рівні, але переходить із лівого боку вертикальної пари на правий. Відображення — дві клітинки одна над одною і третя справа від нижньої.

### Errors
a | Так виглядає перенесення початкової фігури без зміни боку виступу.
b | Верх і низ не міняються місцями під час вертикального відображення.
d | Прямий стовпчик змінює сусідство й форму початкових клітинок.

### Figures
[{"id":"view","target":"question","description":"Три клітинки ліворуч від вертикальної прямої: стовпчик із двох і клітинка зліва від нижньої.","shapes":[{"id":"mirror","type":"line","from":[50,10],"to":[50,90],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"a","type":"polygon","points":[[30,50],[45,50],[45,65],[30,65]],"fill":"blue","color":"blue"},{"id":"b","type":"polygon","points":[[30,35],[45,35],[45,50],[30,50]],"fill":"blue","color":"blue"},{"id":"c","type":"polygon","points":[[15,35],[30,35],[30,50],[15,50]],"fill":"blue","color":"blue"}]},{"id":"result","target":"explanation","description":"Початковий куточок із клітинок і його відображення, у якого нижня клітинка виступає праворуч.","shapes":[{"id":"mirror","type":"line","from":[50,10],"to":[50,90],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"a","type":"polygon","points":[[30,50],[45,50],[45,65],[30,65]],"fill":"blue","color":"blue"},{"id":"b","type":"polygon","points":[[30,35],[45,35],[45,50],[30,50]],"fill":"blue","color":"blue"},{"id":"c","type":"polygon","points":[[15,35],[30,35],[30,50],[15,50]],"fill":"blue","color":"blue"},{"id":"ar","type":"reflect","source":"a","axis":[[50,0],[50,100]]},{"id":"br","type":"reflect","source":"b","axis":[[50,0],[50,100]]},{"id":"cr","type":"reflect","source":"c","axis":[[50,0],[50,100]]}]}]

## sym-cut-hole | 2
### Skill
folded-holes | Визначати число отворів після розгортання двічі складеного аркуша

### Question
Аркуш склали навпіл зліва направо, а потім ще навпіл зверху вниз. В отриманих шарах прокололи один маленький отвір, не потрапивши на жоден згин і не торкнувшись краю. Скільки отворів буде на повністю розгорнутому аркуші?

### Options
a | 1
b | 2
c | 3
d | 4

### Answer
d
### Hint
Скільки окремих шарів паперу проколює голка і чи можуть отвори збігтися на згині?

### Theory
folds, mirror
### Explanation
Після двох згинів голка проходить крізь чотири шари. Умова виключає збіг отворів на лініях згину. Після розгортання буде чотири отвори.

### Errors
a | Одне місце проколу на складеному аркуші проходить крізь кілька шарів.
b | Два отвори були б після одного згину у два шари.
c | Усі чотири шари проколото; жоден із чотирьох слідів не збігається з іншим.

### Figures
[{"id":"result","target":"explanation","description":"Розгорнутий аркуш і чотири отвори, отримані двома відображеннями.","shapes":[{"id":"paper","type":"polygon","points":[[10,10],[90,10],[90,90],[10,90]]},{"id":"v","type":"line","from":[50,10],"to":[50,90],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"h","type":"line","from":[10,50],"to":[90,50],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"hole","type":"circle","center":[72,32],"radius":2},{"id":"r1","type":"reflect","source":"hole","axis":[[50,0],[50,100]]},{"id":"r2","type":"reflect","source":"hole","axis":[[0,50],[100,50]]},{"id":"r3","type":"reflect","source":"r1","axis":[[0,50],[100,50]]}]}]

## sym-pair-test | 2
### Skill
check-reflected-pair | Перевіряти дзеркальну пару за положенням обох точок

### Question
Яка пара точок симетрична відносно червоної лінії m?
### Options
a | A і B
b | A і C
c | A і D
d | B і C

### Answer
c
### Hint
Перевірте і відстань до лінії, і розташування точок уздовж неї.

### Theory
mirror
### Explanation
A і D мають однакове положення по горизонталі; вони на дві клітинки вище й нижче від лінії. B теж знизу, але зміщена праворуч. C стоїть під A, але лише за одну клітинку від лінії. Дзеркальну пару утворюють A і D.

### Errors
a | Точка B зміщена вздовж лінії відносно A: під час згинання точки не збігатимуться.
b | C лежить у тому самому стовпці, але відстані A і C до лінії різні.
d | B і C розташовані по один бік лінії й під час відображення не переходять одна в одну.

### Figures
[{"id":"view","target":"question","description":"Сітка й горизонтальна m. A на дві клітинки вище від m; D на дві нижче від m у тому самому стовпці; C на одну нижче від m у тому самому стовпці; B нижче від m і правіше від A.","shapes":[{"id":"gx-10","type":"line","from":[10,10],"to":[10,90],"color":"muted","strokeWidth":1},{"id":"gy-10","type":"line","from":[10,10],"to":[90,10],"color":"muted","strokeWidth":1},{"id":"gx-30","type":"line","from":[30,10],"to":[30,90],"color":"muted","strokeWidth":1},{"id":"gy-30","type":"line","from":[10,30],"to":[90,30],"color":"muted","strokeWidth":1},{"id":"gx-50","type":"line","from":[50,10],"to":[50,90],"color":"muted","strokeWidth":1},{"id":"gy-50","type":"line","from":[10,50],"to":[90,50],"color":"muted","strokeWidth":1},{"id":"gx-70","type":"line","from":[70,10],"to":[70,90],"color":"muted","strokeWidth":1},{"id":"gy-70","type":"line","from":[10,70],"to":[90,70],"color":"muted","strokeWidth":1},{"id":"gx-90","type":"line","from":[90,10],"to":[90,90],"color":"muted","strokeWidth":1},{"id":"gy-90","type":"line","from":[10,90],"to":[90,90],"color":"muted","strokeWidth":1},{"id":"l","type":"line","from":[10,50],"to":[90,50],"dashed":true,"strokeWidth":2.5,"color":"red"},{"id":"a","type":"point","at":[30,90]},{"id":"a-name","type":"label","at":[30,95],"text":"A"},{"id":"d","type":"point","at":[30,10]},{"id":"dn","type":"label","at":[22,10],"text":"D"},{"id":"c","type":"point","at":[30,30]},{"id":"cn","type":"label","at":[22,30],"text":"C"},{"id":"b","type":"point","at":[70,10]},{"id":"bn","type":"label","at":[78,10],"text":"B"},{"id":"ln","type":"label","at":[92,55],"text":"m"}]}]

## sym-segment-hinge | 2
### Skill
reflect-segment | Відображати відрізок, перевіряючи образи обох кінців

### Question
Відобрази відрізок AB відносно червоної пунктирної прямої. На якому малюнку показано отриманий відрізок?

### Options
a | Малюнок 1
b | Малюнок 2
c | Малюнок 3
d | Малюнок 4

### Answer
a
### Hint
Перевір кожен кінець відрізка окремо. Порівняй його висоту й відстань до прямої до і після відображення.

### Theory
mirror
### Explanation
Точка A лежить на прямій і залишається на місці. Точка B переходить праворуч на таку саму відстань від прямої та лишається на тій самій висоті. Сполучи ці два місця, щоб отримати відображений відрізок.

### Errors
b | Точка A на прямій залишається на місці. Точка B має перейти на інший бік.
c | Під час відображення відносно вертикальної прямої висота точки B зберігається.
d | Точка B залишається на тій самій відстані від прямої, тому вона не може потрапити на неї.

### Figures
[{"id":"view","target":"question","description":"Кінець A відрізка лежить на вертикальній прямій, кінець B — ліворуч і нижче.","shapes":[{"id":"mirror","type":"line","from":[50,10],"to":[50,90],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"ab","type":"line","from":[50,75],"to":[20,25]},{"id":"a","type":"point","at":[50,75]},{"id":"a-name","type":"label","at":[61,75],"text":"A"},{"id":"b","type":"point","at":[20,25]},{"id":"b-name","type":"label","at":[20,34],"text":"B"}]},{"id":"choice-a","target":"option:a","description":"A на вертикальній прямій. B праворуч від неї, на тій самій висоті й на тій самій відстані від прямої.","shapes":[{"id":"gx-10","type":"line","from":[10,10],"to":[10,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-20","type":"line","from":[20,10],"to":[20,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-30","type":"line","from":[30,10],"to":[30,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-40","type":"line","from":[40,10],"to":[40,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-50","type":"line","from":[50,10],"to":[50,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-60","type":"line","from":[60,10],"to":[60,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-70","type":"line","from":[70,10],"to":[70,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-80","type":"line","from":[80,10],"to":[80,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-90","type":"line","from":[90,10],"to":[90,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-10","type":"line","from":[10,10],"to":[90,10],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-20","type":"line","from":[10,20],"to":[90,20],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-30","type":"line","from":[10,30],"to":[90,30],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-40","type":"line","from":[10,40],"to":[90,40],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-50","type":"line","from":[10,50],"to":[90,50],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-60","type":"line","from":[10,60],"to":[90,60],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-70","type":"line","from":[10,70],"to":[90,70],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-80","type":"line","from":[10,80],"to":[90,80],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-90","type":"line","from":[10,90],"to":[90,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"m","type":"line","from":[50,10],"to":[50,90],"color":"red","strokeWidth":2.5,"dashed":true},{"id":"ab","type":"line","from":[50,75],"to":[80,25],"color":"blue","strokeWidth":2.5,"dashed":false},{"id":"a","type":"point","at":[50,75],"color":"ink"},{"id":"b","type":"point","at":[80,25],"color":"ink"},{"id":"an","type":"label","at":[50,87],"text":"A","color":"ink"},{"id":"bn","type":"label","at":[80,13],"text":"B","color":"ink"}]},{"id":"choice-b","target":"option:b","description":"A праворуч від прямої на тій самій висоті, B на початковому місці ліворуч.","shapes":[{"id":"gx-10","type":"line","from":[10,10],"to":[10,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-20","type":"line","from":[20,10],"to":[20,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-30","type":"line","from":[30,10],"to":[30,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-40","type":"line","from":[40,10],"to":[40,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-50","type":"line","from":[50,10],"to":[50,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-60","type":"line","from":[60,10],"to":[60,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-70","type":"line","from":[70,10],"to":[70,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-80","type":"line","from":[80,10],"to":[80,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-90","type":"line","from":[90,10],"to":[90,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-10","type":"line","from":[10,10],"to":[90,10],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-20","type":"line","from":[10,20],"to":[90,20],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-30","type":"line","from":[10,30],"to":[90,30],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-40","type":"line","from":[10,40],"to":[90,40],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-50","type":"line","from":[10,50],"to":[90,50],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-60","type":"line","from":[10,60],"to":[90,60],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-70","type":"line","from":[10,70],"to":[90,70],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-80","type":"line","from":[10,80],"to":[90,80],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-90","type":"line","from":[10,90],"to":[90,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"m","type":"line","from":[50,10],"to":[50,90],"color":"red","strokeWidth":2.5,"dashed":true},{"id":"ab","type":"line","from":[80,75],"to":[20,25],"color":"blue","strokeWidth":2.5,"dashed":false},{"id":"a","type":"point","at":[80,75],"color":"ink"},{"id":"b","type":"point","at":[20,25],"color":"ink"},{"id":"an","type":"label","at":[80,87],"text":"A","color":"ink"},{"id":"bn","type":"label","at":[20,13],"text":"B","color":"ink"}]},{"id":"choice-c","target":"option:c","description":"A на прямій, B праворуч від неї й вище від початкового положення B.","shapes":[{"id":"gx-10","type":"line","from":[10,10],"to":[10,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-20","type":"line","from":[20,10],"to":[20,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-30","type":"line","from":[30,10],"to":[30,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-40","type":"line","from":[40,10],"to":[40,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-50","type":"line","from":[50,10],"to":[50,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-60","type":"line","from":[60,10],"to":[60,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-70","type":"line","from":[70,10],"to":[70,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-80","type":"line","from":[80,10],"to":[80,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-90","type":"line","from":[90,10],"to":[90,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-10","type":"line","from":[10,10],"to":[90,10],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-20","type":"line","from":[10,20],"to":[90,20],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-30","type":"line","from":[10,30],"to":[90,30],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-40","type":"line","from":[10,40],"to":[90,40],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-50","type":"line","from":[10,50],"to":[90,50],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-60","type":"line","from":[10,60],"to":[90,60],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-70","type":"line","from":[10,70],"to":[90,70],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-80","type":"line","from":[10,80],"to":[90,80],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-90","type":"line","from":[10,90],"to":[90,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"m","type":"line","from":[50,10],"to":[50,90],"color":"red","strokeWidth":2.5,"dashed":true},{"id":"ab","type":"line","from":[50,75],"to":[80,45],"color":"blue","strokeWidth":2.5,"dashed":false},{"id":"a","type":"point","at":[50,75],"color":"ink"},{"id":"b","type":"point","at":[80,45],"color":"ink"},{"id":"an","type":"label","at":[50,87],"text":"A","color":"ink"},{"id":"bn","type":"label","at":[80,33],"text":"B","color":"ink"}]},{"id":"choice-d","target":"option:d","description":"Обидва кінці A і B лежать на червоній прямій.","shapes":[{"id":"gx-10","type":"line","from":[10,10],"to":[10,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-20","type":"line","from":[20,10],"to":[20,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-30","type":"line","from":[30,10],"to":[30,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-40","type":"line","from":[40,10],"to":[40,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-50","type":"line","from":[50,10],"to":[50,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-60","type":"line","from":[60,10],"to":[60,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-70","type":"line","from":[70,10],"to":[70,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-80","type":"line","from":[80,10],"to":[80,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-90","type":"line","from":[90,10],"to":[90,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-10","type":"line","from":[10,10],"to":[90,10],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-20","type":"line","from":[10,20],"to":[90,20],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-30","type":"line","from":[10,30],"to":[90,30],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-40","type":"line","from":[10,40],"to":[90,40],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-50","type":"line","from":[10,50],"to":[90,50],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-60","type":"line","from":[10,60],"to":[90,60],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-70","type":"line","from":[10,70],"to":[90,70],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-80","type":"line","from":[10,80],"to":[90,80],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-90","type":"line","from":[10,90],"to":[90,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"m","type":"line","from":[50,10],"to":[50,90],"color":"red","strokeWidth":2.5,"dashed":true},{"id":"ab","type":"line","from":[50,75],"to":[50,25],"color":"blue","strokeWidth":2.5,"dashed":false},{"id":"a","type":"point","at":[50,75],"color":"ink"},{"id":"b","type":"point","at":[50,25],"color":"ink"},{"id":"an","type":"label","at":[50,87],"text":"A","color":"ink"},{"id":"bn","type":"label","at":[50,13],"text":"B","color":"ink"}]},{"id":"result","target":"explanation","description":"A залишається на вертикальній прямій, кінець B відображено праворуч.","shapes":[{"id":"mirror","type":"line","from":[50,10],"to":[50,90],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"ab","type":"line","from":[50,75],"to":[20,25]},{"id":"image","type":"reflect","source":"ab","axis":[[50,0],[50,100]]},{"id":"a","type":"point","at":[50,75]}]}]

## sym-segment-cross | 3
### Skill
reflect-segment | Відображати відрізок, перевіряючи образи обох кінців

### Question
Відобрази відрізок AB відносно червоної пунктирної прямої. На якому малюнку правильно показано обидва кінці нового відрізка?
### Options
a | Малюнок 1
b | Малюнок 2
c | Малюнок 3
d | Малюнок 4

### Answer
b
### Hint
Перевір кожен кінець відрізка окремо. Порівняй його висоту й відстань до прямої до і після відображення.

### Theory
mirror
### Explanation
Рахуй клітинки від червоної прямої. Точка A була на одну клітинку праворуч і перейде на одну клітинку ліворуч. Точка B була на три клітинки ліворуч і перейде на три клітинки праворуч. Обидві точки залишаться на тій самій висоті.

### Errors
a | Верхня точка має залишитися у верхньому ряду, а нижня — у нижньому.
c | Відстані від прямої переплутано. Для A це одна клітинка, для B — три.
d | На місці залишається лише точка перетину відрізка з прямою. Обидва кінці мають перейти на інший бік.

### Figures
[{"id":"view","target":"question","description":"Відрізок AB на сітці. A на одну клітинку правіше від прямої у верхньому ряду, B на три клітинки лівіше в нижньому.","shapes":[{"id":"gx-10","type":"line","from":[10,10],"to":[10,90],"color":"muted","strokeWidth":1},{"id":"gy-10","type":"line","from":[10,10],"to":[90,10],"color":"muted","strokeWidth":1},{"id":"gx-20","type":"line","from":[20,10],"to":[20,90],"color":"muted","strokeWidth":1},{"id":"gy-20","type":"line","from":[10,20],"to":[90,20],"color":"muted","strokeWidth":1},{"id":"gx-30","type":"line","from":[30,10],"to":[30,90],"color":"muted","strokeWidth":1},{"id":"gy-30","type":"line","from":[10,30],"to":[90,30],"color":"muted","strokeWidth":1},{"id":"gx-40","type":"line","from":[40,10],"to":[40,90],"color":"muted","strokeWidth":1},{"id":"gy-40","type":"line","from":[10,40],"to":[90,40],"color":"muted","strokeWidth":1},{"id":"gx-50","type":"line","from":[50,10],"to":[50,90],"color":"muted","strokeWidth":1},{"id":"gy-50","type":"line","from":[10,50],"to":[90,50],"color":"muted","strokeWidth":1},{"id":"gx-60","type":"line","from":[60,10],"to":[60,90],"color":"muted","strokeWidth":1},{"id":"gy-60","type":"line","from":[10,60],"to":[90,60],"color":"muted","strokeWidth":1},{"id":"gx-70","type":"line","from":[70,10],"to":[70,90],"color":"muted","strokeWidth":1},{"id":"gy-70","type":"line","from":[10,70],"to":[90,70],"color":"muted","strokeWidth":1},{"id":"gx-80","type":"line","from":[80,10],"to":[80,90],"color":"muted","strokeWidth":1},{"id":"gy-80","type":"line","from":[10,80],"to":[90,80],"color":"muted","strokeWidth":1},{"id":"gx-90","type":"line","from":[90,10],"to":[90,90],"color":"muted","strokeWidth":1},{"id":"gy-90","type":"line","from":[10,90],"to":[90,90],"color":"muted","strokeWidth":1},{"id":"mirror","type":"line","from":[50,10],"to":[50,90],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"ab","type":"line","from":[60,70],"to":[20,30]},{"id":"a","type":"point","at":[60,70]},{"id":"a-name","type":"label","at":[60,79],"text":"A"},{"id":"b","type":"point","at":[20,30]},{"id":"b-name","type":"label","at":[20,39],"text":"B"}]},{"id":"choice-a","target":"option:a","description":"A на клітинку ліворуч від прямої в нижньому ряду, B на три клітинки праворуч у верхньому ряду.","shapes":[{"id":"gx-10","type":"line","from":[10,10],"to":[10,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-20","type":"line","from":[20,10],"to":[20,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-30","type":"line","from":[30,10],"to":[30,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-40","type":"line","from":[40,10],"to":[40,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-50","type":"line","from":[50,10],"to":[50,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-60","type":"line","from":[60,10],"to":[60,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-70","type":"line","from":[70,10],"to":[70,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-80","type":"line","from":[80,10],"to":[80,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-90","type":"line","from":[90,10],"to":[90,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-10","type":"line","from":[10,10],"to":[90,10],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-20","type":"line","from":[10,20],"to":[90,20],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-30","type":"line","from":[10,30],"to":[90,30],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-40","type":"line","from":[10,40],"to":[90,40],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-50","type":"line","from":[10,50],"to":[90,50],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-60","type":"line","from":[10,60],"to":[90,60],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-70","type":"line","from":[10,70],"to":[90,70],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-80","type":"line","from":[10,80],"to":[90,80],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-90","type":"line","from":[10,90],"to":[90,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"m","type":"line","from":[50,10],"to":[50,90],"color":"red","strokeWidth":2.5,"dashed":true},{"id":"ab","type":"line","from":[40,30],"to":[80,70],"color":"blue","strokeWidth":2.5,"dashed":false},{"id":"a","type":"point","at":[40,30],"color":"ink"},{"id":"b","type":"point","at":[80,70],"color":"ink"},{"id":"an","type":"label","at":[40,42],"text":"A","color":"ink"},{"id":"bn","type":"label","at":[80,58],"text":"B","color":"ink"}]},{"id":"choice-b","target":"option:b","description":"A на клітинку ліворуч від прямої у верхньому ряду, B на три клітинки праворуч у нижньому ряду.","shapes":[{"id":"gx-10","type":"line","from":[10,10],"to":[10,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-20","type":"line","from":[20,10],"to":[20,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-30","type":"line","from":[30,10],"to":[30,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-40","type":"line","from":[40,10],"to":[40,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-50","type":"line","from":[50,10],"to":[50,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-60","type":"line","from":[60,10],"to":[60,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-70","type":"line","from":[70,10],"to":[70,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-80","type":"line","from":[80,10],"to":[80,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-90","type":"line","from":[90,10],"to":[90,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-10","type":"line","from":[10,10],"to":[90,10],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-20","type":"line","from":[10,20],"to":[90,20],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-30","type":"line","from":[10,30],"to":[90,30],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-40","type":"line","from":[10,40],"to":[90,40],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-50","type":"line","from":[10,50],"to":[90,50],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-60","type":"line","from":[10,60],"to":[90,60],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-70","type":"line","from":[10,70],"to":[90,70],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-80","type":"line","from":[10,80],"to":[90,80],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-90","type":"line","from":[10,90],"to":[90,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"m","type":"line","from":[50,10],"to":[50,90],"color":"red","strokeWidth":2.5,"dashed":true},{"id":"ab","type":"line","from":[40,70],"to":[80,30],"color":"blue","strokeWidth":2.5,"dashed":false},{"id":"a","type":"point","at":[40,70],"color":"ink"},{"id":"b","type":"point","at":[80,30],"color":"ink"},{"id":"an","type":"label","at":[40,82],"text":"A","color":"ink"},{"id":"bn","type":"label","at":[80,18],"text":"B","color":"ink"}]},{"id":"choice-c","target":"option:c","description":"A на три клітинки ліворуч від прямої у верхньому ряду, B на клітинку праворуч у нижньому ряду.","shapes":[{"id":"gx-10","type":"line","from":[10,10],"to":[10,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-20","type":"line","from":[20,10],"to":[20,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-30","type":"line","from":[30,10],"to":[30,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-40","type":"line","from":[40,10],"to":[40,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-50","type":"line","from":[50,10],"to":[50,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-60","type":"line","from":[60,10],"to":[60,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-70","type":"line","from":[70,10],"to":[70,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-80","type":"line","from":[80,10],"to":[80,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-90","type":"line","from":[90,10],"to":[90,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-10","type":"line","from":[10,10],"to":[90,10],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-20","type":"line","from":[10,20],"to":[90,20],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-30","type":"line","from":[10,30],"to":[90,30],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-40","type":"line","from":[10,40],"to":[90,40],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-50","type":"line","from":[10,50],"to":[90,50],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-60","type":"line","from":[10,60],"to":[90,60],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-70","type":"line","from":[10,70],"to":[90,70],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-80","type":"line","from":[10,80],"to":[90,80],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-90","type":"line","from":[10,90],"to":[90,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"m","type":"line","from":[50,10],"to":[50,90],"color":"red","strokeWidth":2.5,"dashed":true},{"id":"ab","type":"line","from":[20,70],"to":[60,30],"color":"blue","strokeWidth":2.5,"dashed":false},{"id":"a","type":"point","at":[20,70],"color":"ink"},{"id":"b","type":"point","at":[60,30],"color":"ink"},{"id":"an","type":"label","at":[20,82],"text":"A","color":"ink"},{"id":"bn","type":"label","at":[60,18],"text":"B","color":"ink"}]},{"id":"choice-d","target":"option:d","description":"A і B на тих самих вузлах сітки, що на початковому малюнку.","shapes":[{"id":"gx-10","type":"line","from":[10,10],"to":[10,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-20","type":"line","from":[20,10],"to":[20,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-30","type":"line","from":[30,10],"to":[30,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-40","type":"line","from":[40,10],"to":[40,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-50","type":"line","from":[50,10],"to":[50,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-60","type":"line","from":[60,10],"to":[60,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-70","type":"line","from":[70,10],"to":[70,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-80","type":"line","from":[80,10],"to":[80,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gx-90","type":"line","from":[90,10],"to":[90,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-10","type":"line","from":[10,10],"to":[90,10],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-20","type":"line","from":[10,20],"to":[90,20],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-30","type":"line","from":[10,30],"to":[90,30],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-40","type":"line","from":[10,40],"to":[90,40],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-50","type":"line","from":[10,50],"to":[90,50],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-60","type":"line","from":[10,60],"to":[90,60],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-70","type":"line","from":[10,70],"to":[90,70],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-80","type":"line","from":[10,80],"to":[90,80],"color":"muted","strokeWidth":1,"dashed":false},{"id":"gy-90","type":"line","from":[10,90],"to":[90,90],"color":"muted","strokeWidth":1,"dashed":false},{"id":"m","type":"line","from":[50,10],"to":[50,90],"color":"red","strokeWidth":2.5,"dashed":true},{"id":"ab","type":"line","from":[60,70],"to":[20,30],"color":"blue","strokeWidth":2.5,"dashed":false},{"id":"a","type":"point","at":[60,70],"color":"ink"},{"id":"b","type":"point","at":[20,30],"color":"ink"},{"id":"an","type":"label","at":[60,82],"text":"A","color":"ink"},{"id":"bn","type":"label","at":[20,18],"text":"B","color":"ink"}]},{"id":"result","target":"explanation","description":"Початковий відрізок і його відображення; перетин з віссю спільний.","shapes":[{"id":"gx-10","type":"line","from":[10,10],"to":[10,90],"color":"muted","strokeWidth":1},{"id":"gy-10","type":"line","from":[10,10],"to":[90,10],"color":"muted","strokeWidth":1},{"id":"gx-20","type":"line","from":[20,10],"to":[20,90],"color":"muted","strokeWidth":1},{"id":"gy-20","type":"line","from":[10,20],"to":[90,20],"color":"muted","strokeWidth":1},{"id":"gx-30","type":"line","from":[30,10],"to":[30,90],"color":"muted","strokeWidth":1},{"id":"gy-30","type":"line","from":[10,30],"to":[90,30],"color":"muted","strokeWidth":1},{"id":"gx-40","type":"line","from":[40,10],"to":[40,90],"color":"muted","strokeWidth":1},{"id":"gy-40","type":"line","from":[10,40],"to":[90,40],"color":"muted","strokeWidth":1},{"id":"gx-50","type":"line","from":[50,10],"to":[50,90],"color":"muted","strokeWidth":1},{"id":"gy-50","type":"line","from":[10,50],"to":[90,50],"color":"muted","strokeWidth":1},{"id":"gx-60","type":"line","from":[60,10],"to":[60,90],"color":"muted","strokeWidth":1},{"id":"gy-60","type":"line","from":[10,60],"to":[90,60],"color":"muted","strokeWidth":1},{"id":"gx-70","type":"line","from":[70,10],"to":[70,90],"color":"muted","strokeWidth":1},{"id":"gy-70","type":"line","from":[10,70],"to":[90,70],"color":"muted","strokeWidth":1},{"id":"gx-80","type":"line","from":[80,10],"to":[80,90],"color":"muted","strokeWidth":1},{"id":"gy-80","type":"line","from":[10,80],"to":[90,80],"color":"muted","strokeWidth":1},{"id":"gx-90","type":"line","from":[90,10],"to":[90,90],"color":"muted","strokeWidth":1},{"id":"gy-90","type":"line","from":[10,90],"to":[90,90],"color":"muted","strokeWidth":1},{"id":"mirror","type":"line","from":[50,10],"to":[50,90],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"ab","type":"line","from":[60,70],"to":[20,30]},{"id":"image","type":"reflect","source":"ab","axis":[[50,0],[50,100]]}]}]

## sym-side-square | 2
### Skill
reflect-shared-side | Визначати спільну частину фігури та її відображення у стороні

### Question
Квадрат ABCD відобразили відносно його сторони CD. Яка частина початкового квадрата збігатиметься з відображеним квадратом?
### Options
a | Увесь квадрат
b | Лише вершина C
c | Лише сторона CD
d | Лише сторона AB

### Answer
c
### Hint
Подивіться, які точки розташовані на прямій, а які мають перейти на інший бік.

### Theory
mirror
### Explanation
C і D лежать на прямій, як і всі точки сторони CD. Решта точок квадрата переходить на інший бік лінії й не залишається всередині початкового квадрата. Спільна частина — саме сторона CD.

### Errors
a | Пряма відображення лежить на межі квадрата, тому відображена внутрішня область розташована з іншого боку.
b | На прямій залишається не лише C: уся сторона CD нерухома.
d | AB не лежить на прямій й переходить на інший бік CD.

### Figures
[{"id":"view","target":"question","description":"Квадрат ABCD ліворуч від вертикальної лінії через сторону CD.","shapes":[{"id":"sq","type":"polygon","points":[[20,25],[20,65],[60,65],[60,25]]},{"id":"l","type":"line","from":[60,12],"to":[60,82],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"a","type":"label","at":[12,25],"text":"A"},{"id":"b","type":"label","at":[12,65],"text":"B"},{"id":"c","type":"label","at":[68,65],"text":"C"},{"id":"d","type":"label","at":[68,25],"text":"D"}]},{"id":"result","target":"explanation","description":"Два квадрати по різні боки спільної сторони CD.","shapes":[{"id":"sq","type":"polygon","points":[[20,25],[20,65],[60,65],[60,25]]},{"id":"image","type":"reflect","source":"sq","axis":[[60,0],[60,100]]},{"id":"cd","type":"line","from":[60,25],"to":[60,65],"strokeWidth":2.5}]}]

## sym-circle-image | 2
### Skill
reflect-circle | Визначати центр і розмір відображеного кола

### Question
Центр кола A розташований на дві клітинки лівіше від вертикальної прямої m. Радіус — одна клітинка. Яке коло отримаємо під час відображення?

### Options
a | Центр на одну клітинку праворуч, радіус дві клітинки
b | Центр на дві клітинки праворуч, радіус дві клітинки
c | Центр на дві клітинки ліворуч, радіус одна клітинка
d | Центр на дві клітинки праворуч, радіус одна клітинка

### Answer
d
### Hint
Простежте центр і окремо перевірте, чи змінюється радіус під час відображення.

### Theory
mirror
### Explanation
Центр перейде на дві клітинки праворуч від прямої на попередній висоті. Відстані під час відображення зберігаються, тому радіус залишиться однією клітинкою. Отримаємо коло з центром на дві клітинки праворуч і радіусом одна клітинка.

### Errors
a | Відстань центра до прямої й радіус не міняються місцями.
b | Відображення не збільшує радіус: розмір кола зберігається.
c | Це початкове коло. Його центр поза прямою має змінити бік.

### Figures
[{"id":"view","target":"question","description":"Сітка й коло радіуса одна клітинка з центром A за дві клітинки ліворуч від m.","shapes":[{"id":"gx-10","type":"line","from":[10,10],"to":[10,90],"color":"muted","strokeWidth":1},{"id":"gy-10","type":"line","from":[10,10],"to":[90,10],"color":"muted","strokeWidth":1},{"id":"gx-20","type":"line","from":[20,10],"to":[20,90],"color":"muted","strokeWidth":1},{"id":"gy-20","type":"line","from":[10,20],"to":[90,20],"color":"muted","strokeWidth":1},{"id":"gx-30","type":"line","from":[30,10],"to":[30,90],"color":"muted","strokeWidth":1},{"id":"gy-30","type":"line","from":[10,30],"to":[90,30],"color":"muted","strokeWidth":1},{"id":"gx-40","type":"line","from":[40,10],"to":[40,90],"color":"muted","strokeWidth":1},{"id":"gy-40","type":"line","from":[10,40],"to":[90,40],"color":"muted","strokeWidth":1},{"id":"gx-50","type":"line","from":[50,10],"to":[50,90],"color":"muted","strokeWidth":1},{"id":"gy-50","type":"line","from":[10,50],"to":[90,50],"color":"muted","strokeWidth":1},{"id":"gx-60","type":"line","from":[60,10],"to":[60,90],"color":"muted","strokeWidth":1},{"id":"gy-60","type":"line","from":[10,60],"to":[90,60],"color":"muted","strokeWidth":1},{"id":"gx-70","type":"line","from":[70,10],"to":[70,90],"color":"muted","strokeWidth":1},{"id":"gy-70","type":"line","from":[10,70],"to":[90,70],"color":"muted","strokeWidth":1},{"id":"gx-80","type":"line","from":[80,10],"to":[80,90],"color":"muted","strokeWidth":1},{"id":"gy-80","type":"line","from":[10,80],"to":[90,80],"color":"muted","strokeWidth":1},{"id":"gx-90","type":"line","from":[90,10],"to":[90,90],"color":"muted","strokeWidth":1},{"id":"gy-90","type":"line","from":[10,90],"to":[90,90],"color":"muted","strokeWidth":1},{"id":"mirror","type":"line","from":[50,10],"to":[50,90],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"mirror-name","type":"label","at":[56,92],"text":"m"},{"id":"c","type":"circle","center":[30,50],"radius":10},{"id":"a","type":"point","at":[30,50]},{"id":"an","type":"label","at":[30,69],"text":"A"}]},{"id":"result","target":"explanation","description":"Початкове коло та його рівний за розміром дзеркальний образ.","shapes":[{"id":"gx-10","type":"line","from":[10,10],"to":[10,90],"color":"muted","strokeWidth":1},{"id":"gy-10","type":"line","from":[10,10],"to":[90,10],"color":"muted","strokeWidth":1},{"id":"gx-20","type":"line","from":[20,10],"to":[20,90],"color":"muted","strokeWidth":1},{"id":"gy-20","type":"line","from":[10,20],"to":[90,20],"color":"muted","strokeWidth":1},{"id":"gx-30","type":"line","from":[30,10],"to":[30,90],"color":"muted","strokeWidth":1},{"id":"gy-30","type":"line","from":[10,30],"to":[90,30],"color":"muted","strokeWidth":1},{"id":"gx-40","type":"line","from":[40,10],"to":[40,90],"color":"muted","strokeWidth":1},{"id":"gy-40","type":"line","from":[10,40],"to":[90,40],"color":"muted","strokeWidth":1},{"id":"gx-50","type":"line","from":[50,10],"to":[50,90],"color":"muted","strokeWidth":1},{"id":"gy-50","type":"line","from":[10,50],"to":[90,50],"color":"muted","strokeWidth":1},{"id":"gx-60","type":"line","from":[60,10],"to":[60,90],"color":"muted","strokeWidth":1},{"id":"gy-60","type":"line","from":[10,60],"to":[90,60],"color":"muted","strokeWidth":1},{"id":"gx-70","type":"line","from":[70,10],"to":[70,90],"color":"muted","strokeWidth":1},{"id":"gy-70","type":"line","from":[10,70],"to":[90,70],"color":"muted","strokeWidth":1},{"id":"gx-80","type":"line","from":[80,10],"to":[80,90],"color":"muted","strokeWidth":1},{"id":"gy-80","type":"line","from":[10,80],"to":[90,80],"color":"muted","strokeWidth":1},{"id":"gx-90","type":"line","from":[90,10],"to":[90,90],"color":"muted","strokeWidth":1},{"id":"gy-90","type":"line","from":[10,90],"to":[90,90],"color":"muted","strokeWidth":1},{"id":"mirror","type":"line","from":[50,10],"to":[50,90],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"mirror-name","type":"label","at":[56,92],"text":"m"},{"id":"c","type":"circle","center":[30,50],"radius":10},{"id":"image","type":"reflect","source":"c","axis":[[50,0],[50,100]]}]}]

## sym-tilted-pair | 3
### Skill
check-reflection-method | Перевіряти спосіб побудови відображення відносно похилої прямої

### Question
На малюнку точка A і похила пряма m. Як побудувати відображення точки A відносно m?

### Options
a | Провести з A горизонталь до m і продовжити її за m на ту саму довжину
b | Провести з A перпендикуляр до m і продовжити його за m на ту саму довжину
c | Сполучити A з будь-якою точкою на m і продовжити відрізок за m на ту саму довжину
d | Провести з A вертикаль до m і продовжити її за m на ту саму довжину

### Answer
b
### Hint
—

### Theory
mirror
### Explanation
Проведи з A пряму, яка перетинає m під прямим кутом. Від місця перетину відклади з іншого боку стільки ж, скільки від нього до A. Так отримаєш відображення точки A.

### Errors
a | Горизонтальна пряма утворює прямий кут із вертикальною, а m похила.
c | Відрізок до довільної точки на m може перетнути її під косим кутом. Для відображення потрібен прямий кут.
d | Вертикальна пряма утворює прямий кут із горизонтальною, а m похила.

### Figures
[{"id":"view","target":"question","description":"Похила червона пряма m і точка A поза нею.","shapes":[{"id":"l","type":"line","from":[15,25],"to":[85,75],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"a","type":"point","at":[25,75]},{"id":"a-name","type":"label","at":[25,84],"text":"A"},{"id":"ln","type":"label","at":[90,78],"text":"m"}]}]

## sym-hidden-axis | 4
### Skill
recover-mirror | Відновлювати пряму відображення за заданою парою й застосовувати до іншої точки

### Question
Аркуш у клітинку зігнули по невідомій прямій. Точка A точно потрапила на B. A розташована на дві клітинки лівіше від O, B — на дві клітинки вище від O. На малюнку є ще точка C: на дві клітинки лівіше й на дві нижче від O. Де буде C за того самого згину?

### Options
a | На дві клітинки правіше й на дві нижче від O
b | На дві клітинки лівіше й на дві вище від O
c | На дві клітинки правіше й на дві вище від O
d | У точці O

### Answer
c
### Hint
Спочатку знайдіть згин, який суміщає A з B. Він має ділити сполучення A і B навпіл під прямим кутом.

### Theory
mirror
### Explanation
Щоб A ліворуч від O потрапила на B зверху від O, згин має проходити через O з лівого верхнього кута в правий нижній. За такого згину нижнє ліве місце C переходить у верхнє праве. Образ C розташований на дві клітинки правіше й на дві вище від O.

### Errors
a | Це відображення у вертикальній лінії, але така лінія перенесла б A праворуч, а не в B.
b | Це відображення в горизонтальній лінії, але вона залишила б A на місці.
d | Відображення зберігає відстань до згину; C поза згином не може потрапити в його точку O.

### Figures
[{"id":"view","target":"question","description":"Поле в клітинку: O в середині, A на дві клітинки ліворуч, B на дві зверху, C на дві ліворуч і дві знизу. Згин не показано.","shapes":[{"id":"gx-10","type":"line","from":[10,10],"to":[10,90],"color":"muted","strokeWidth":1},{"id":"gy-10","type":"line","from":[10,10],"to":[90,10],"color":"muted","strokeWidth":1},{"id":"gx-30","type":"line","from":[30,10],"to":[30,90],"color":"muted","strokeWidth":1},{"id":"gy-30","type":"line","from":[10,30],"to":[90,30],"color":"muted","strokeWidth":1},{"id":"gx-50","type":"line","from":[50,10],"to":[50,90],"color":"muted","strokeWidth":1},{"id":"gy-50","type":"line","from":[10,50],"to":[90,50],"color":"muted","strokeWidth":1},{"id":"gx-70","type":"line","from":[70,10],"to":[70,90],"color":"muted","strokeWidth":1},{"id":"gy-70","type":"line","from":[10,70],"to":[90,70],"color":"muted","strokeWidth":1},{"id":"gx-90","type":"line","from":[90,10],"to":[90,90],"color":"muted","strokeWidth":1},{"id":"gy-90","type":"line","from":[10,90],"to":[90,90],"color":"muted","strokeWidth":1},{"id":"o","type":"point","at":[50,50]},{"id":"o-name","type":"label","at":[50,59],"text":"O"},{"id":"a","type":"point","at":[10,50]},{"id":"a-name","type":"label","at":[10,59],"text":"A"},{"id":"b","type":"point","at":[50,90]},{"id":"b-name","type":"label","at":[50,95],"text":"B"},{"id":"c","type":"point","at":[10,10]},{"id":"cn","type":"label","at":[20,10],"text":"C"}]},{"id":"result","target":"explanation","description":"Відновлений похилий згин і точки C та її відображення.","shapes":[{"id":"gx-10","type":"line","from":[10,10],"to":[10,90],"color":"muted","strokeWidth":1},{"id":"gy-10","type":"line","from":[10,10],"to":[90,10],"color":"muted","strokeWidth":1},{"id":"gx-30","type":"line","from":[30,10],"to":[30,90],"color":"muted","strokeWidth":1},{"id":"gy-30","type":"line","from":[10,30],"to":[90,30],"color":"muted","strokeWidth":1},{"id":"gx-50","type":"line","from":[50,10],"to":[50,90],"color":"muted","strokeWidth":1},{"id":"gy-50","type":"line","from":[10,50],"to":[90,50],"color":"muted","strokeWidth":1},{"id":"gx-70","type":"line","from":[70,10],"to":[70,90],"color":"muted","strokeWidth":1},{"id":"gy-70","type":"line","from":[10,70],"to":[90,70],"color":"muted","strokeWidth":1},{"id":"gx-90","type":"line","from":[90,10],"to":[90,90],"color":"muted","strokeWidth":1},{"id":"gy-90","type":"line","from":[10,90],"to":[90,90],"color":"muted","strokeWidth":1},{"id":"fold","type":"line","from":[10,90],"to":[90,10],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"c","type":"point","at":[10,10]},{"id":"image","type":"reflect","source":"c","axis":[[0,100],[100,0]]},{"id":"o","type":"point","at":[50,50]}]}]

## sym-one-axis-repair | 5
### Skill
minimal-axis-repair | Вибирати мінімальне виправлення візерунка за вимоги рівно однієї осі

### Question
На квадратному полі 4 × 4 зафарбовано кілька клітинок. Яку одну порожню клітинку треба зафарбувати, щоб візерунок мав рівно одну вісь симетрії? Рахуй ряди зверху вниз, а стовпці — зліва направо.

### Options
a | Ряд 1, стовпець 2
b | Ряд 3, стовпець 2
c | Ряд 3, стовпець 3
d | Ряд 1, стовпець 4

### Answer
b
### Hint
Перевірте, яка симетрія вже є. Потім перевірте, як нова клітинка змінює число осей.

### Theory
mirror, minimal-completion
### Explanation
Початкові клітинки в рядах зверху вниз: (4,1), (3,1), (4,2), (1,3), (2,4). Вони збігаються під час відображення в діагоналі з лівого нижнього кута в правий верхній. Клітинка «ряд 3, стовпець 2» лежить на цій діагоналі й зберігає її, не створюючи інших осей. Клітинки «ряд 1, стовпець 2» і «ряд 3, стовпець 3» залишають непарні клітинки й не дають жодної з чотирьох осей. Якщо додати верхню праву кутову клітинку, з'явиться ще й друга діагональна вісь — буде дві, а потрібна рівно одна. Підходить клітинка: ряд 3, стовпець 2.

### Errors
a | Після цього додавання у візерунка немає жодної з чотирьох осей: новій клітинці бракує дзеркальних пар.
c | Ця клітинка не лежить на наявній осі й не доповнює всіх пар для іншої; відповідних осей не залишається.
d | Цей варіант зберігає попередню діагональ і створює другу. Дві осі не відповідають вимозі рівно однієї.

### Figures
[{"id":"view","target":"question","description":"Поле 4 на 4. Зафарбовано: ряд 1 стовпець 3; ряд 2 стовпець 4; ряд 3 стовпець 1; ряд 4 стовпці 1 і 2. Ряди зверху вниз, стовпці зліва направо.","shapes":[{"id":"x0","type":"line","from":[20,20],"to":[20,80],"color":"muted"},{"id":"y0","type":"line","from":[20,20],"to":[80,20],"color":"muted"},{"id":"x1","type":"line","from":[35,20],"to":[35,80],"color":"muted"},{"id":"y1","type":"line","from":[20,35],"to":[80,35],"color":"muted"},{"id":"x2","type":"line","from":[50,20],"to":[50,80],"color":"muted"},{"id":"y2","type":"line","from":[20,50],"to":[80,50],"color":"muted"},{"id":"x3","type":"line","from":[65,20],"to":[65,80],"color":"muted"},{"id":"y3","type":"line","from":[20,65],"to":[80,65],"color":"muted"},{"id":"x4","type":"line","from":[80,20],"to":[80,80],"color":"muted"},{"id":"y4","type":"line","from":[20,80],"to":[80,80],"color":"muted"},{"id":"c0","type":"polygon","points":[[20,20],[35,20],[35,35],[20,35]],"fill":"blue","color":"blue"},{"id":"c1","type":"polygon","points":[[20,35],[35,35],[35,50],[20,50]],"fill":"blue","color":"blue"},{"id":"c2","type":"polygon","points":[[35,20],[50,20],[50,35],[35,35]],"fill":"blue","color":"blue"},{"id":"c3","type":"polygon","points":[[50,65],[65,65],[65,80],[50,80]],"fill":"blue","color":"blue"},{"id":"c4","type":"polygon","points":[[65,50],[80,50],[80,65],[65,65]],"fill":"blue","color":"blue"},{"id":"rn1","type":"label","at":[10,72.5],"text":"1"},{"id":"cn1","type":"label","at":[27.5,90],"text":"1"},{"id":"rn2","type":"label","at":[10,57.5],"text":"2"},{"id":"cn2","type":"label","at":[42.5,90],"text":"2"},{"id":"rn3","type":"label","at":[10,42.5],"text":"3"},{"id":"cn3","type":"label","at":[57.5,90],"text":"3"},{"id":"rn4","type":"label","at":[10,27.5],"text":"4"},{"id":"cn4","type":"label","at":[72.5,90],"text":"4"}]}]

## sym-circle-axes | 2
### Skill
circle-axes | Визначати осі симетрії кола за його центром

### Question
Які прямі є осями симетрії цього кола на малюнку? Літера O — лише підпис центра, вона не є частиною фігури.
### Options
a | Будь-яка пряма через O
b | Лише вертикальна пряма через O
c | Будь-яка пряма, що торкається кола ззовні
d | Будь-яка пряма, що перетинає коло у двох точках

### Answer
a
### Hint
Під час пробного згинання простежте кілька різних точок контуру. Збігтися має все коло.

### Theory
mirror
### Explanation
Якщо згин проходить через O, центр залишається на місці, а відстані від нього до круглого контуру зберігаються. Круглий контур за будь-якого нахилу такого згину збігається із собою. Пряма поза O перенесла б центр в іншу точку й не підійшла б. Осі — усі прямі через O.

### Errors
b | Вертикальна пряма підходить, але не лише вона: горизонтальна й похилі через центр теж суміщають коло із собою.
c | Лінія, що торкається кола ззовні, не проходить через центр. Відображення перенесло б коло за цю лінію, а не сумістило з початковим.
d | Не кожна пряма, що перетинає коло у двох точках, проходить через центр. Якщо вона проходить повз O, відображення переносить центр і коло не збігається із собою.

### Figures
[{"id":"circle","target":"question","description":"Коло без позначок на контурі; O позначає його центр.","shapes":[{"id":"outline","type":"circle","center":[50,50],"radius":30},{"id":"o","type":"point","at":[50,50]},{"id":"on","type":"label","at":[60,50],"text":"O"}]}]

## sym-forced-fourth-axis | 5
### Skill
infer-dependent-axes | Виводити обов'язкову додаткову вісь із уже заданих симетрій

### Question
Усередині квадратної рамки візерунок складається з однакових крапок. Розміщення цих крапок нам невідоме. Але ми знаємо, що є три осі симетрії: вертикальна, горизонтальна та діагональ із лівого верхнього кута в правий нижній. Іншу діагональ ще не перевіряли. Яке з тверджень правильне?

### Options
a | Друга діагональ теж обов'язково є віссю
b | Друга діагональ може бути віссю, а може й не бути
c | Друга діагональ обов'язково не є віссю
d | Друга діагональ є віссю лише за парного числа точок

### Answer
a
### Hint
Спробуйте отримати відображення в другій діагоналі, виконавши кілька відображень у вже відомих осях. Не потрібно вгадувати конкретний візерунок.

### Theory
mirror, composition
### Explanation
Візьмімо горизонтальну вісь. Якщо спочатку відобразити точку в ній, потім у відомій діагоналі, а потім ще раз у горизонтальній осі, отримаємо відображення в іншій діагоналі. Два відображення «верх–низ» навколо діагонального відображення змінюють нахил прямої відображення: діагональ із верхнього лівого в нижній правий перетворюється на діагональ із нижнього лівого у верхній правий. Це правильно для будь-якого місця, а не лише для одного прикладу на малюнку. Кожна з трьох дій суміщає цей візерунок із собою, тому й увесь результат суміщає його із собою. Друга діагональ обов'язково є віссю. Парність числа точок не потрібна: до повністю симетричного візерунка можна додати одну точку в центрі, не порушивши жодної осі.

### Errors
b | У цьому випадку осі пов'язані: відображення в іншій діагоналі можна скласти з трьох відображень у вже наявних осях. Вільного вибору немає.
c | Друга діагональ отримується послідовністю відображень, що зберігають візерунок, тому вона теж зберігає його.
d | Центральна точка нерухома за кожного зі згинів. Один центр або візерунок із доданим центром дає непарне число точок і всі чотири осі.

### Figures
[{"id":"axes","target":"question","description":"Квадратна рамка; показано вертикаль, горизонталь і діагональ із верхнього лівого в нижній правий кут. Точки конкретного візерунка не задано.","shapes":[{"id":"frame","type":"polygon","points":[[15,15],[85,15],[85,85],[15,85]]},{"id":"v","type":"line","from":[50,10],"to":[50,90],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"h","type":"line","from":[10,50],"to":[90,50],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"d","type":"line","from":[15,85],"to":[85,15],"dashed":true,"color":"red","strokeWidth":2.5}]}]

# rotation | Поворот
## sym-quarter-turn | 1
### Skill
quarter-turn | Визначати напрямок стрілки після чверті оберту

### Question
Стрілка спрямована вгору. Її повернули на чверть оберту за годинниковою стрілкою навколо середини. Куди вона тепер спрямована?

### Options
a | Ліворуч
b | Праворуч
c | Униз
d | Угору

### Answer
b
### Hint
Уявіть рух стрілки годинника від числа 12.

### Theory
turn
### Explanation
За чверть оберту за годинниковою стрілкою верхній кінець переходить на правий бік. Стрілка буде спрямована праворуч.

### Errors
a | Ліворуч отримуємо за чверті оберту проти годинникової стрілки.
c | Униз отримуємо після половини оберту.
d | Напрямок угору повернеться після повного оберту.

### Figures
[{"id":"view","target":"question","description":"Стрілка спрямована вгору; точка O позначає середину.","shapes":[{"id":"up","type":"arrow","from":[50,25],"to":[50,75],"strokeWidth":2.5},{"id":"o","type":"point","at":[50,50]},{"id":"on","type":"label","at":[61,47],"text":"O"}]},{"id":"result","target":"explanation","description":"Початкова стрілка вгору та її положення після чверті оберту за годинниковою стрілкою.","shapes":[{"id":"up","type":"arrow","from":[50,25],"to":[50,75],"strokeWidth":2.5},{"id":"right","type":"rotate","source":"up","center":[50,50],"angle":-90},{"id":"o","type":"point","at":[50,50]}]}]

## sym-half-turn | 1
### Skill
half-turn-point | Визначати положення точки після половини оберту навколо заданого центра

### Question
Стрілку повертають на половину оберту навколо O. Де опиниться вістря стрілки?

### Options
a | Вище й лівіше від O
b | Вище й правіше від O
c | Нижче й правіше від O
d | Нижче й лівіше від O

### Answer
c
### Hint
Уяви, що вістря стрілки рухається по колу навколо O. Яка частина кола відповідає половині оберту?

### Theory
turn
### Explanation
Спочатку стрілка спрямована вгору й ліворуч від O. Після половини оберту вона спрямована в протилежний бік. Вістря стрілки опиниться нижче й правіше від O.

### Errors
a | Це початковий бік від центра, поворот ще не виконано.
b | Змінено лише лівий бік, але верх теж має стати низом.
d | Змінено лише верх, але лівий бік теж має стати правим.

### Figures
[{"id":"halfturn-q","target":"question","description":"Стрілка спрямована з O вгору й ліворуч.","shapes":[{"id":"radius","type":"arrow","from":[50,50],"to":[30,70],"color":"ink","strokeWidth":2.5},{"id":"o","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[50,50]},{"id":"on","type":"label","color":"ink","at":[57,55],"text":"O"}]},{"id":"halfturn-e","target":"explanation","description":"Початкова стрілка спрямована вгору й ліворуч, а після повороту — вниз і праворуч від O.","shapes":[{"id":"before","type":"arrow","from":[50,50],"to":[30,70],"color":"muted","strokeWidth":2.5},{"id":"after","type":"arrow","from":[50,50],"to":[70,30],"color":"blue","strokeWidth":2.5},{"id":"o","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[50,50]},{"id":"on","type":"label","color":"ink","at":[57,55],"text":"O"}]}]

## sym-rectangle-turn | 2
### Skill
rotation-invariance | Перевіряти збіг заданої фігури із собою під час повороту

### Question
Довжина і ширина прямокутника різні. Його повертають навколо середини. Який найменший із названих поворотів сумістить його з попереднім положенням?

### Options
a | Чверть оберту
b | Половина оберту
c | Три чверті оберту
d | Повний оберт

### Answer
b
### Hint
Перевірте, куди потрапляють довгі сторони.

### Theory
turn
### Explanation
Після чверті оберту ширина й висота поміняються місцями і фігура не збігатиметься. Після половини протилежні сторони збігатимуться. Найменший відповідний поворот — половина оберту.

### Errors
a | Чверть оберту міняє місцями різні ширину й висоту.
c | Три чверті оберту також змінюють розташування довгих сторін.
d | Повний оберт підходить, але половина — менший відповідний поворот.

### Figures
[{"id":"view","target":"question","description":"Прямокутник із позначеною серединою.","shapes":[{"id":"rect","type":"polygon","points":[[15,30],[85,30],[85,70],[15,70]]},{"id":"o","type":"point","at":[50,50]}]}]

## sym-flag-turn | 3
### Skill
successive-turns | Визначати положення позначки після послідовних поворотів

### Question
У квадратної картки верхній правий кут позначено крапкою. Картку повернули навколо середини спочатку на чверть оберту за годинниковою стрілкою, а потім ще на половину оберту. Де на малюнку опиниться позначка після двох поворотів?

### Options
a | У верхньому правому
b | У нижньому правому
c | У нижньому лівому
d | У верхньому лівому

### Answer
d
### Hint
Простежте положення позначки після кожного з двох поворотів.

### Theory
turn
### Explanation
Перший поворот переносить верхній правий кут у нижній правий. Половина оберту переносить його в протилежний, верхній лівий. Позначка буде у верхньому лівому куті. На схемі 0 — початкове положення, 1 — після першого кроку, 2 — після другого.

### Errors
a | Один повний оберт повернув би позначку, але виконано три чверті.
b | Це проміжне положення після першого повороту.
c | Це результат половини оберту з початкового положення без першого кроку.

### Figures
[{"id":"flag-q","target":"question","description":"На квадратній картці позначено лише верхній правий кут.","shapes":[{"id":"square","type":"polygon","color":"ink","dashed":false,"strokeWidth":2.5,"fill":"none","points":[[20,20],[80,20],[80,80],[20,80]]},{"id":"mark","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[80,80]}]},{"id":"flag-e","target":"explanation","description":"Позначка переходить із верхнього правого кута в нижній правий, потім у верхній лівий; числа 0, 1 і 2 позначають початкове положення й кроки.","shapes":[{"id":"square","type":"polygon","color":"ink","dashed":false,"strokeWidth":2.5,"fill":"none","points":[[20,20],[80,20],[80,80],[20,80]]},{"id":"mark","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[80,80]},{"id":"first","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[80,20.000000000000004]},{"id":"second","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[20.000000000000004,80]},{"id":"n0","type":"label","color":"ink","at":[87,87],"text":"0"},{"id":"n1","type":"label","color":"ink","at":[87,13],"text":"1"},{"id":"n2","type":"label","color":"ink","at":[13,87],"text":"2"}]}]

## sym-turn-center | 3
### Skill
half-turn-point | Визначати положення точки після половини оберту навколо заданого центра

### Question
Точку A повертають навколо O на половину оберту. Де опиниться A відносно свого попереднього місця?

### Options
a | На дві клітинки правіше й на дві вище
b | На одну клітинку правіше й на одну вище
c | На дві клітинки лівіше й на дві нижче
d | На тому самому місці

### Answer
a
### Hint
Позначте, яка точка рухається, а яка залишається нерухомою. Простежте лише точку, що рухається.

### Theory
turn
### Explanation
До повороту A розташована на одну клітинку лівіше й на одну нижче від O. Після половини оберту точка опиниться з протилежного боку від O, на тій самій відстані: на одну клітинку правіше й на одну вище від O. Від початкового до нового положення A — дві клітинки праворуч і дві вгору.

### Errors
b | Це положення центра O. Після половини оберту відстань від A до O зберігається.
c | Початкова точка розташована лівіше й нижче від O. Після половини оберту нова точка буде правіше й вище від O.
d | На місці залишається центр O. Точка A опиниться з протилежного боку від O.

### Figures
[{"id":"center-q","target":"question","description":"A на одну клітинку лівіше й нижче від центра O.","shapes":[{"id":"v0","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,20],"to":[20,80]},{"id":"v1","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[30,20],"to":[30,80]},{"id":"v2","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[40,20],"to":[40,80]},{"id":"v3","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[50,20],"to":[50,80]},{"id":"v4","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[60,20],"to":[60,80]},{"id":"v5","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[70,20],"to":[70,80]},{"id":"v6","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[80,20],"to":[80,80]},{"id":"h0","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,20],"to":[80,20]},{"id":"h1","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,30],"to":[80,30]},{"id":"h2","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,40],"to":[80,40]},{"id":"h3","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,50],"to":[80,50]},{"id":"h4","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,60],"to":[80,60]},{"id":"h5","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,70],"to":[80,70]},{"id":"h6","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,80],"to":[80,80]},{"id":"o","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[50,50]},{"id":"a","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[40,40]},{"id":"on","type":"label","color":"ink","at":[56,54],"text":"O"},{"id":"an","type":"label","color":"ink","at":[34,34],"text":"A"}]},{"id":"center-e","target":"explanation","description":"На одній діагоналі сітки позначено A нижче й лівіше від O та результат A′ вище й правіше від O. O — середина відрізка між ними.","shapes":[{"id":"v0","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,20],"to":[20,80]},{"id":"v1","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[30,20],"to":[30,80]},{"id":"v2","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[40,20],"to":[40,80]},{"id":"v3","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[50,20],"to":[50,80]},{"id":"v4","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[60,20],"to":[60,80]},{"id":"v5","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[70,20],"to":[70,80]},{"id":"v6","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[80,20],"to":[80,80]},{"id":"h0","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,20],"to":[80,20]},{"id":"h1","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,30],"to":[80,30]},{"id":"h2","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,40],"to":[80,40]},{"id":"h3","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,50],"to":[80,50]},{"id":"h4","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,60],"to":[80,60]},{"id":"h5","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,70],"to":[80,70]},{"id":"h6","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,80],"to":[80,80]},{"id":"o","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[50,50]},{"id":"a","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[40,40]},{"id":"image","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[60,60]},{"id":"pair","type":"line","color":"ink","dashed":true,"strokeWidth":1,"from":[40,40],"to":[60,60]},{"id":"on","type":"label","color":"ink","at":[56,47],"text":"O"},{"id":"an","type":"label","color":"ink","at":[34,34],"text":"A"},{"id":"in","type":"label","color":"ink","at":[67,66],"text":"A′"}]}]

## sym-missing-petal | 2
### Skill
complete-half-turn | Доповнювати візерунок до збігу після половини оберту

### Question
Чотири однакові кружечки стоять навколо центра. Треба додати точки лише в лівий кружечок, щоб візерунок збігався після половини оберту. Скільки додати?
### Options
a | 0
c | 1
b | 2
d | 3

### Answer
c
### Hint
Під час половини оберту порівнюйте протилежні кружечки.

### Theory
turn, whole-pattern
### Explanation
Верхній і нижній кружечки вже утворюють відповідну пару. Лівий має збігатися з правим, де одна точка біля зовнішнього краю. У лівий кружечок потрібно додати одну точку у відповідному місці.

### Errors
a | Лівий і правий кружечки залишилися б різними.
b | Дві точки копіювали б верхній кружечок, але він не протилежний лівому.
d | Три точки не збігаються з однією точкою праворуч.

### Figures
[{"id":"view","target":"question","description":"Чотири кружечки навколо позначеного центра: у верхньому й нижньому по дві точки, у правому одна, лівий порожній.","shapes":[{"id":"up","type":"circle","center":[50,77],"radius":12},{"id":"down","type":"circle","center":[50,23],"radius":12},{"id":"right","type":"circle","center":[77,50],"radius":12},{"id":"left","type":"circle","center":[23,50],"radius":12},{"id":"u1","type":"point","at":[50,72]},{"id":"u2","type":"point","at":[50,82]},{"id":"d1","type":"point","at":[50,18]},{"id":"d2","type":"point","at":[50,28]},{"id":"r1","type":"point","at":[82,50]},{"id":"o","type":"point","at":[50,50]}]},{"id":"result","target":"explanation","description":"Після доповнення біля лівого краю лівого кружечка з'явилася одна точка.","shapes":[{"id":"up","type":"circle","center":[50,77],"radius":12},{"id":"down","type":"circle","center":[50,23],"radius":12},{"id":"right","type":"circle","center":[77,50],"radius":12},{"id":"left","type":"circle","center":[23,50],"radius":12},{"id":"u1","type":"point","at":[50,72]},{"id":"u2","type":"point","at":[50,82]},{"id":"d1","type":"point","at":[50,18]},{"id":"d2","type":"point","at":[50,28]},{"id":"r1","type":"point","at":[82,50]},{"id":"l1","type":"rotate","source":"r1","center":[50,50],"angle":180}]}]

## sym-letter-turn | 2
### Skill
rotation-invariance | Перевіряти збіг заданої фігури із собою під час повороту

### Question
На картці намальована літера Н. Що станеться з малюнком після половини оберту навколо його середини?
### Options
a | Збігатиметься лише перекладина
b | Утвориться інша форма
c | Збігатимуться палички, але не перекладина
d | Увесь малюнок збігатиметься з попереднім

### Answer
d
### Hint
Дивіться на розташування трьох відрізків, а не на назву літери.

### Theory
turn
### Explanation
Половина оберту міняє місцями рівні вертикальні палички. Середня перекладина займає попереднє місце. Тому весь малюнок літери Н збігатиметься з попереднім.

### Errors
a | Вертикальні палички теж збігатимуться, помінявшись місцями.
b | У цьому точному написанні всі три частини зберігають загальне розташування.
c | Перекладина розташована точно посередині й також збігається.

### Figures
[{"id":"view","target":"question","description":"Точне написання Н: дві вертикальні лінії з перекладиною посередині.","shapes":[{"id":"left","type":"line","from":[30,20],"to":[30,80],"strokeWidth":2.5},{"id":"right","type":"line","from":[70,20],"to":[70,80],"strokeWidth":2.5},{"id":"bar","type":"line","from":[30,50],"to":[70,50],"strokeWidth":2.5}]}]

## sym-turn-fixed | 1
### Skill
rotation-center-fixed | Визначати положення самого центра під час повороту

### Question
Точка O є точкою перетину діагоналей квадрата. Якщо квадрат повернути навколо точки O, де опиниться точка O?

### Options
a | У верхньому куті картки
b | У нижньому куті картки
c | На попередньому місці
d | У середині правої сторони

### Answer
c
### Hint
—

### Theory
turn
### Explanation
Центр — нерухома точка повороту. Решта точок рухається навколо нього. O залишиться на попередньому місці.

### Errors
a | Кут переміщується навколо O, але O не переходить у кут.
b | Поворот не переносить свій центр у нижній кут.
d | Середина сторони обертається навколо O, а не стає новим місцем O.

### Figures
[{"id":"view","target":"question","description":"Квадрат із двома діагоналями. Точка O позначена на їх перетині.","shapes":[{"id":"sq","type":"polygon","points":[[20,20],[80,20],[80,80],[20,80]]},{"id":"diag-one","type":"line","from":[20,20],"to":[80,80],"color":"muted","strokeWidth":1,"dashed":false},{"id":"diag-two","type":"line","from":[20,80],"to":[80,20],"color":"muted","strokeWidth":1,"dashed":false},{"id":"o","type":"point","at":[50,50]},{"id":"o-name","type":"label","at":[50,59],"text":"O"}]}]

## sym-quarter-mark | 3
### Skill
rotate-marked-shape | Повертати фігуру разом із її додатковою позначкою

### Question
Стрілка спрямована вгору, а маленький кружечок розташований праворуч від її верхнього кінця. Увесь малюнок повертають на чверть оберту проти годинникової стрілки навколо O — середини стрілки. Який результат отримаємо?

### Options
a | Стрілка ліворуч, кружечок над її лівим кінцем
b | Стрілка ліворуч, кружечок під її лівим кінцем
c | Стрілка праворуч, кружечок під її правим кінцем
d | Стрілка вгору, кружечок ліворуч від верхнього кінця

### Answer
a
### Hint
Повертайте і стрілку, і кружечок навколо одного центра.

### Theory
turn, whole-pattern
### Explanation
Під час чверті оберту проти годинникової стрілки верх переходить ліворуч, а правий бік — угору. Кружечок спочатку праворуч від верхнього кінця: його зміщення праворуч стає зміщенням угору. Тому кружечок буде над лівим кінцем; стрілка спрямована ліворуч.

### Errors
b | Таке положення кружечка отримуємо, якщо повернути лише напрямок стрілки, але неправильно перенести правий бік позначки вниз.
c | Так отримаємо під час чверті оберту за годинниковою стрілкою, тобто в протилежний бік.
d | Напрямок стрілки теж має змінитися: повертається весь малюнок, а не одна позначка.

### Figures
[{"id":"view","target":"question","description":"Вертикальна стрілка вгору; праворуч від верхнього кінця маленький кружечок, середина O.","shapes":[{"id":"up","type":"arrow","from":[50,25],"to":[50,75],"strokeWidth":2.5},{"id":"mark","type":"circle","center":[65,75],"radius":3},{"id":"o","type":"point","at":[50,50]},{"id":"on","type":"label","at":[42,45],"text":"O"}]},{"id":"result","target":"explanation","description":"Початковий малюнок і чверть оберту проти годинникової стрілки.","shapes":[{"id":"up","type":"arrow","from":[50,25],"to":[50,75],"strokeWidth":2.5},{"id":"mark","type":"circle","center":[65,75],"radius":3},{"id":"result-arrow","type":"rotate","source":"up","center":[50,50],"angle":90},{"id":"result-mark","type":"rotate","source":"mark","center":[50,50],"angle":90},{"id":"o","type":"point","at":[50,50]}]}]

## sym-turn-off-center | 4
### Skill
track-rotation-center | Враховувати, який центр указано для кожного повороту

### Question
Точку P, що збігається з точкою O, повернули на пів оберту навколо A, а точка O залишилася на місці.
Потім отриману точку повернули на пів оберту навколо O. Де опиниться P відносно O?
### Options
a | На чотири клітинки ліворуч
b | На дві клітинки ліворуч
c | У точці O
d | На чотири клітинки праворуч

### Answer
a
### Hint
Після кожного кроку позначайте нове положення точки, що рухається; центри залишаються на аркуші.

### Theory
turn, composition
### Explanation
Перший центр A розташований на дві клітинки праворуч від O. Після півоберту P буде ще на дві клітинки правіше від A, тобто на чотири клітинки праворуч від O. Другий півоберт навколо O перенесе її на чотири клітинки ліворуч від O. Підсумок — чотири клітинки ліворуч.

### Errors
b | Така відповідь враховує лише відстань між центрами; після першого кроку P вже за чотири клітинки від O.
c | Два півоберти скасовують один одного лише за одного й того самого центра.
d | Це проміжне місце після першого кроку; другий крок переносить точку на інший бік O.

### Figures
[{"id":"view","target":"question","description":"Горизонтальна пряма з поділками через одну клітинку. O і P збігаються, A на дві клітинки правіше. По обидва боки від O є по п’ять клітинок.","shapes":[{"id":"base","type":"line","from":[10,50],"to":[90,50],"color":"ink","strokeWidth":1.5,"dashed":false},{"id":"tick0","type":"line","from":[10,47],"to":[10,53],"color":"ink","strokeWidth":1.5,"dashed":false},{"id":"tick1","type":"line","from":[18,47],"to":[18,53],"color":"ink","strokeWidth":1.5,"dashed":false},{"id":"tick2","type":"line","from":[26,47],"to":[26,53],"color":"ink","strokeWidth":1.5,"dashed":false},{"id":"tick3","type":"line","from":[34,47],"to":[34,53],"color":"ink","strokeWidth":1.5,"dashed":false},{"id":"tick4","type":"line","from":[42,47],"to":[42,53],"color":"ink","strokeWidth":1.5,"dashed":false},{"id":"tick5","type":"line","from":[50,47],"to":[50,53],"color":"ink","strokeWidth":1.5,"dashed":false},{"id":"tick6","type":"line","from":[58,47],"to":[58,53],"color":"ink","strokeWidth":1.5,"dashed":false},{"id":"tick7","type":"line","from":[66,47],"to":[66,53],"color":"ink","strokeWidth":1.5,"dashed":false},{"id":"tick8","type":"line","from":[74,47],"to":[74,53],"color":"ink","strokeWidth":1.5,"dashed":false},{"id":"tick9","type":"line","from":[82,47],"to":[82,53],"color":"ink","strokeWidth":1.5,"dashed":false},{"id":"tick10","type":"line","from":[90,47],"to":[90,53],"color":"ink","strokeWidth":1.5,"dashed":false},{"id":"o","type":"point","at":[50,50],"color":"ink"},{"id":"on","type":"label","at":[50,39],"text":"O, P","color":"ink"},{"id":"a","type":"point","at":[66,50],"color":"ink"},{"id":"a-name","type":"label","at":[66,59],"text":"A","color":"ink"}]}]

## sym-turn-minimum | 2
### Skill
rotation-invariance | Перевіряти збіг заданої фігури із собою під час повороту

### Question
У квадратної картки позначено лише один кут. Який найменший із перелічених поворотів навколо середини сумістить увесь малюнок, включно з позначкою, з початковим?

### Options
a | Чверть оберту
b | Половина оберту
c | Три чверті оберту
d | Повний оберт

### Answer
d
### Hint
Простежте позначку, а не лише квадратний контур.

### Theory
turn, whole-pattern
### Explanation
Після чверті, половини й трьох чвертей оберту позначка перейде в інший кут. Лише повний оберт поверне її в початковий кут разом з усім контуром. Найменший відповідний із названих — повний оберт.

### Errors
a | Збігатиметься контур квадрата, але позначка потрапить у сусідній кут.
b | Позначка потрапить у протилежний кут, де спочатку її не було.
c | Позначка буде в іншому сусідньому куті; увесь малюнок не збігатиметься.

### Figures
[{"id":"view","target":"question","description":"Квадрат із кружечком біля верхнього лівого кута та позначеною серединою.","shapes":[{"id":"sq","type":"polygon","points":[[20,20],[80,20],[80,80],[20,80]]},{"id":"mark","type":"circle","center":[28,72],"radius":2},{"id":"o","type":"point","at":[50,50]}]}]

## sym-turn-center-find | 3
### Skill
find-half-turn-center | Знаходити центр півоберту за початковим і новим місцем точки

### Question
Після половини оберту точка A потрапила в B. На сітці показано чотири можливі центри: K, L, M і N. Який із них міг бути центром цього повороту?

### Options
a | K
b | L
c | M
d | N

### Answer
c
### Hint
Порівняйте шлях від A до вибраного центра зі шляхом від нього до B.

### Theory
turn
### Explanation
Під час півоберту центр лежить посередині відрізка від A до B. На малюнку це M: від A до M три клітинки праворуч і дві вгору, і від M до B стільки ж. Центр — M.

### Errors
a | K лежить між A і B по горизонталі, але не ділить сполучення навпіл.
b | L вище від відрізка AB; через неї не можна провести прямий шлях від A до протилежної точки B.
d | N не лежить посередині відрізка AB: відстані від N до A і B різні.

### Figures
[{"id":"view","target":"question","description":"Поле в клітинку: A ліворуч унизу, B праворуч угорі; K, L, M та окрема точка N — кандидати центра.","shapes":[{"id":"gx-10","type":"line","from":[10,10],"to":[10,90],"color":"muted","strokeWidth":1},{"id":"gy-10","type":"line","from":[10,10],"to":[90,10],"color":"muted","strokeWidth":1},{"id":"gx-20","type":"line","from":[20,10],"to":[20,90],"color":"muted","strokeWidth":1},{"id":"gy-20","type":"line","from":[10,20],"to":[90,20],"color":"muted","strokeWidth":1},{"id":"gx-30","type":"line","from":[30,10],"to":[30,90],"color":"muted","strokeWidth":1},{"id":"gy-30","type":"line","from":[10,30],"to":[90,30],"color":"muted","strokeWidth":1},{"id":"gx-40","type":"line","from":[40,10],"to":[40,90],"color":"muted","strokeWidth":1},{"id":"gy-40","type":"line","from":[10,40],"to":[90,40],"color":"muted","strokeWidth":1},{"id":"gx-50","type":"line","from":[50,10],"to":[50,90],"color":"muted","strokeWidth":1},{"id":"gy-50","type":"line","from":[10,50],"to":[90,50],"color":"muted","strokeWidth":1},{"id":"gx-60","type":"line","from":[60,10],"to":[60,90],"color":"muted","strokeWidth":1},{"id":"gy-60","type":"line","from":[10,60],"to":[90,60],"color":"muted","strokeWidth":1},{"id":"gx-70","type":"line","from":[70,10],"to":[70,90],"color":"muted","strokeWidth":1},{"id":"gy-70","type":"line","from":[10,70],"to":[90,70],"color":"muted","strokeWidth":1},{"id":"gx-80","type":"line","from":[80,10],"to":[80,90],"color":"muted","strokeWidth":1},{"id":"gy-80","type":"line","from":[10,80],"to":[90,80],"color":"muted","strokeWidth":1},{"id":"gx-90","type":"line","from":[90,10],"to":[90,90],"color":"muted","strokeWidth":1},{"id":"gy-90","type":"line","from":[10,90],"to":[90,90],"color":"muted","strokeWidth":1},{"id":"a","type":"point","at":[20,30]},{"id":"a-name","type":"label","at":[20,39],"text":"A"},{"id":"b","type":"point","at":[80,70]},{"id":"bn","type":"label","at":[86,77],"text":"B"},{"id":"k","type":"point","at":[40,40]},{"id":"kn","type":"label","at":[35,33],"text":"K"},{"id":"l","type":"point","at":[50,70]},{"id":"ln","type":"label","at":[50,81],"text":"L"},{"id":"m","type":"point","at":[50,50]},{"id":"mn","type":"label","at":[56,47],"text":"M"},{"id":"n","type":"point","at":[80,40]},{"id":"nn","type":"label","at":[86,36],"text":"N"}]}]

## sym-turn-unknown | 3
### Skill
infer-turn-from-mark | Відновлювати поворот за позначкою й переносити іншу деталь

### Question
Квадратну картку один раз повернули навколо середини за годинниковою стрілкою. Кружечок із верхнього лівого кута опинився у верхньому правому. До повороту стрілка в центрі дивилася ліворуч. Куди вона дивиться тепер?
### Options
a | Ліворуч
b | Униз
c | Праворуч
d | Угору

### Answer
d
### Hint
Спочатку відновіть поворот за переміщенням кута, потім застосуйте його до стрілки.

### Theory
turn
### Explanation
Верхній лівий кут переходить у верхній правий після чверті оберту за годинниковою стрілкою. Такий поворот змінює напрямок «ліворуч» на «вгору». Стрілка тепер спрямована вгору.

### Errors
a | Це попередній напрямок без повороту.
b | Це чверть оберту проти годинникової стрілки; вона перенесла б позначку в нижній лівий кут.
c | Це половина оберту; за неї позначка потрапила б у нижній правий кут.

### Figures
[{"id":"view","target":"question","description":"Початкова квадратна картка з позначкою у верхньому лівому куті й стрілкою ліворуч у центрі.","shapes":[{"id":"sq","type":"polygon","points":[[20,20],[80,20],[80,80],[20,80]]},{"id":"mark","type":"circle","center":[25,75],"radius":2},{"id":"a","type":"arrow","from":[63,50],"to":[37,50],"strokeWidth":2.5}]}]

## sym-turn-board | 5
### Skill
repair-quarter-pattern | Знаходити мінімальні зміни візерунка для чверті оберту

### Question
Дев'ять маленьких стрілок розташовані в клітинках квадрата 3 × 3. За одну зміну можна повернути одну стрілку в будь-який із чотирьох напрямків або замінити її кружечком без позначок. Позиції змінювати не можна. Яке найменше число змін потрібне, щоб увесь візерунок збігався після чверті оберту за годинниковою стрілкою навколо середини квадрата?

### Options
a | 2
b | 3
c | 4
d | 5

### Answer
c
### Hint
Окремо простежте кутові клітинки, середини сторін і центральну клітинку. Для кожного кола переміщень виберіть, що можна залишити.

### Theory
turn, minimal-completion
### Explanation
Центральна стрілка залишається у своїй клітинці, але змінює напрямок, тому її обов'язково замінити кружечком: одна зміна. Для кутів можна залишити верхню ліву стрілку вгору, верхню праву праворуч і нижню праву вниз; нижню ліву потрібно спрямувати ліворуч: ще одна зміна. У середин сторін верхня стрілка вгору й нижня вниз узгоджені, але праву потрібно спрямувати праворуч, ліву — ліворуч: ще дві зміни. Менше двох змін у цій групі не можна: із чотирьох можливих початкових напрямків жоден не узгоджує більше двох наявних стрілок. Заміна всієї четвірки кружечками потребувала б чотирьох змін. Разом мінімум — чотири зміни. На малюнку показано один із візерунків, які можна отримати за чотири зміни. Синім позначено три повернуті стрілки та кружечок замість центральної стрілки.

### Errors
a | Одного виправлення центра й одного кута недостатньо: середини сторін іще не збігатимуться після чверті оберту.
b | У групі середин сторін не можна зберегти три стрілки: будь-які три містять несумісну пару. Потрібні дві зміни в цій групі.
d | Чотирьох достатньо: замінити центр кружечком, повернути нижню ліву кутову й дві бічні стрілки. Тому п'ять не мінімум.

### Figures
[{"id":"view","target":"question","description":"Квадратна сітка 3 на 3. Напрямки за рядами: угору, угору, праворуч; угору, угору, угору; униз, униз, униз.","shapes":[{"id":"x0","type":"line","from":[32.8571,32.8571],"to":[32.8571,67.1429],"color":"muted"},{"id":"y0","type":"line","from":[32.8571,32.8571],"to":[67.1429,32.8571],"color":"muted"},{"id":"x1","type":"line","from":[44.2857,32.8571],"to":[44.2857,67.1429],"color":"muted"},{"id":"y1","type":"line","from":[32.8571,44.2857],"to":[67.1429,44.2857],"color":"muted"},{"id":"x2","type":"line","from":[55.7143,32.8571],"to":[55.7143,67.1429],"color":"muted"},{"id":"y2","type":"line","from":[32.8571,55.7143],"to":[67.1429,55.7143],"color":"muted"},{"id":"x3","type":"line","from":[67.1429,32.8571],"to":[67.1429,67.1429],"color":"muted"},{"id":"y3","type":"line","from":[32.8571,67.1429],"to":[67.1429,67.1429],"color":"muted"},{"id":"a00","type":"arrow","from":[38.5714,58.2286],"to":[38.5714,64.6286],"strokeWidth":2.5},{"id":"a01","type":"arrow","from":[50,58.2286],"to":[50,64.6286],"strokeWidth":2.5},{"id":"a02","type":"arrow","from":[58.2286,61.4286],"to":[64.6286,61.4286],"strokeWidth":2.5},{"id":"a10","type":"arrow","from":[38.5714,46.8],"to":[38.5714,53.2],"strokeWidth":2.5},{"id":"a11","type":"arrow","from":[50,46.8],"to":[50,53.2],"strokeWidth":2.5},{"id":"a12","type":"arrow","from":[61.4286,46.8],"to":[61.4286,53.2],"strokeWidth":2.5},{"id":"a20","type":"arrow","from":[38.5714,41.7714],"to":[38.5714,35.3714],"strokeWidth":2.5},{"id":"a21","type":"arrow","from":[50,41.7714],"to":[50,35.3714],"strokeWidth":2.5},{"id":"a22","type":"arrow","from":[61.4286,41.7714],"to":[61.4286,35.3714],"strokeWidth":2.5}]},{"id":"turn-board-solution","target":"explanation","description":"У центрі кружечок. Ліворуч у середньому й нижньому рядах стрілки спрямовані ліворуч, праворуч у середньому ряду — праворуч. Ці чотири зміни показано синім.","shapes":[{"id":"x0","type":"line","from":[32.8571,32.8571],"to":[32.8571,67.1429],"color":"muted"},{"id":"y0","type":"line","from":[32.8571,32.8571],"to":[67.1429,32.8571],"color":"muted"},{"id":"x1","type":"line","from":[44.2857,32.8571],"to":[44.2857,67.1429],"color":"muted"},{"id":"y1","type":"line","from":[32.8571,44.2857],"to":[67.1429,44.2857],"color":"muted"},{"id":"x2","type":"line","from":[55.7143,32.8571],"to":[55.7143,67.1429],"color":"muted"},{"id":"y2","type":"line","from":[32.8571,55.7143],"to":[67.1429,55.7143],"color":"muted"},{"id":"x3","type":"line","from":[67.1429,32.8571],"to":[67.1429,67.1429],"color":"muted"},{"id":"y3","type":"line","from":[32.8571,67.1429],"to":[67.1429,67.1429],"color":"muted"},{"id":"a00","type":"arrow","from":[38.5714,58.2286],"to":[38.5714,64.6286],"strokeWidth":2.5},{"id":"a01","type":"arrow","from":[50,58.2286],"to":[50,64.6286],"strokeWidth":2.5},{"id":"a02","type":"arrow","from":[58.2286,61.4286],"to":[64.6286,61.4286],"strokeWidth":2.5},{"id":"a10","type":"arrow","from":[41.7714,50],"to":[35.3714,50],"color":"blue","strokeWidth":2.5},{"id":"a11","type":"circle","center":[50,50],"radius":2.4,"color":"blue","strokeWidth":2.5},{"id":"a12","type":"arrow","from":[58.2286,50],"to":[64.6286,50],"color":"blue","strokeWidth":2.5},{"id":"a20","type":"arrow","from":[41.7714,38.5714],"to":[35.3714,38.5714],"color":"blue","strokeWidth":2.5},{"id":"a21","type":"arrow","from":[50,41.7714],"to":[50,35.3714],"strokeWidth":2.5},{"id":"a22","type":"arrow","from":[61.4286,41.7714],"to":[61.4286,35.3714],"strokeWidth":2.5}]}]

# symmetry-combinations | Поєднання й візерунки
## sym-two-mirrors | 3
### Skill
compose-reflections | Визначати результат послідовних відображень

### Question
Дві прямі проходять через O: одна вертикальна, інша горизонтальна. Точку спочатку відображають відносно вертикальної прямої, а потім відносно горизонтальної. Який один рух дасть той самий результат для будь-якої точки?

### Options
a | Зміщення на одну клітинку праворуч
b | Поворот на половину оберту навколо O
c | Відображення відносно вертикальної прямої
d | Поворот на чверть оберту навколо O

### Answer
b
### Hint
Простеж за точкою A на малюнку. Окремо перевір, що змінюється під час кожного відображення.

### Theory
composition, mirror, turn
### Explanation
Після двох відображень змінюються обидва боки відносно O, а відстані зберігаються. Це збігається з половиною оберту навколо O. Один рівносильний рух — половина оберту.

### Errors
a | Фіксоване зміщення не залишає O нерухомою.
c | Одне вертикальне відображення не міняє верх і низ місцями.
d | Чверть оберту переносить точку на сусідній, а не протилежний бік.

### Figures
[{"id":"view","target":"question","description":"Вертикальна й горизонтальна пунктирні лінії перетинаються в O; точка A вище й лівіше від O.","shapes":[{"id":"v","type":"line","from":[50,10],"to":[50,90],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"h","type":"line","from":[10,50],"to":[90,50],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"o","type":"point","at":[50,50]},{"id":"on","type":"label","at":[57,44],"text":"O"},{"id":"a","type":"point","at":[25,75]},{"id":"a-name","type":"label","at":[25,84],"text":"A"}]}]

## sym-double-mirror | 2
### Skill
compose-reflections | Визначати результат послідовних відображень

### Question
Трикутник відобразили відносно прямої, а потім отриманий трикутник ще раз відобразили відносно тієї самої прямої. Де опиниться трикутник після двох відображень?

### Options
a | На початковому місці
b | Удвічі далі від прямої
c | Повністю на прямій
d | На місці першого відображення

### Answer
a
### Hint
Простежте пару відповідних точок по обидва боки прямої.

### Theory
composition, mirror, turn
### Explanation
Перше відображення переносить кожну точку через пряму на таку саму відстань. Друге повертає її на початковий бік і відстань. Остаточний малюнок буде на початковому місці.

### Errors
b | Кожне відображення зберігає відстань до прямої, не подвоює її.
c | На прямій залишаються лише точки, що вже лежать на ній.
d | Перше відображення переносить трикутник на інший бік прямої, а друге повертає його на початкове місце.

### Figures
[{"id":"view","target":"question","description":"Прямокутний трикутник ліворуч від червоної пунктирної прямої.","shapes":[{"id":"mirror","type":"line","from":[50,10],"to":[50,90],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"tri","type":"polygon","points":[[15,25],[40,25],[15,70]]}]},{"id":"result","target":"explanation","description":"Трикутник і перше відображення. Повторне відображення повертає початковий контур.","shapes":[{"id":"mirror","type":"line","from":[50,10],"to":[50,90],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"tri","type":"polygon","points":[[15,25],[40,25],[15,70]]},{"id":"once","type":"reflect","source":"tri","axis":[[50,0],[50,100]]},{"id":"twice","type":"reflect","source":"once","axis":[[50,0],[50,100]]}]}]

## sym-mirror-order | 3
### Skill
compose-reflections | Визначати результат послідовних відображень

### Question
Відобрази A відносно V, а отриману точку — відносно D. Точку B відобрази відносно D, а отриману точку — відносно V. З якого боку від O опиняться точки?

### Options
a | Обидві праворуч від O
b | Обидві ліворуч від O
c | Результат для A праворуч, для B ліворуч
d | Результат для A ліворуч, для B праворуч

### Answer
c
### Hint
Для кожної точки перевір, де вона опиниться після першого відображення. Потім виконай друге.

### Theory
composition, mirror, turn
### Explanation
A лежить на V, тому перше відображення залишає її на місці. Відображення відносно D переносить її праворуч від O. B лежить на D, тому її перше відображення теж залишає її на місці. Далі вертикальна пряма V переносить її ліворуч. Результат для A розташований праворуч від O, результат для B — ліворуч.

### Errors
a | Точка B спочатку залишається на D, а потім переходить через V на лівий бік.
b | Точка A спочатку залишається на V. Під час відображення відносно D вона переходить праворуч.
d | Відносно похилої прямої D точка A відображається праворуч. Точка B після відображення відносно вертикальної V опиниться ліворуч.

### Figures
[{"id":"order-q","target":"question","description":"Вертикальна V і похила D, яка піднімається зліва направо, перетинаються в O. A на V вище від O, B на D праворуч угорі.","shapes":[{"id":"v","type":"line","color":"red","dashed":true,"strokeWidth":2.5,"from":[50,10],"to":[50,90]},{"id":"d","type":"line","color":"red","dashed":true,"strokeWidth":2.5,"from":[20,20],"to":[80,80]},{"id":"o","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[50,50]},{"id":"a","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[50,70]},{"id":"vn","type":"label","color":"ink","at":[50,95],"text":"V"},{"id":"dn","type":"label","color":"ink","at":[85,85],"text":"D"},{"id":"on","type":"label","color":"ink","at":[43,57],"text":"O"},{"id":"an","type":"label","color":"ink","at":[43,74],"text":"A"},{"id":"b","type":"point","at":[72,72],"color":"ink"},{"id":"bn","type":"label","at":[79,69],"text":"B","color":"ink"}]},{"id":"order-e","target":"explanation","description":"Початкові точки A і B. Після двох відображень A′ опинилася праворуч від O, B′ — ліворуч.","shapes":[{"id":"v","type":"line","color":"red","dashed":true,"strokeWidth":2.5,"from":[50,10],"to":[50,90]},{"id":"d","type":"line","color":"red","dashed":true,"strokeWidth":2.5,"from":[20,20],"to":[80,80]},{"id":"o","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[50,50]},{"id":"a","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[50,70]},{"id":"vn","type":"label","color":"ink","at":[50,95],"text":"V"},{"id":"dn","type":"label","color":"ink","at":[85,85],"text":"D"},{"id":"on","type":"label","color":"ink","at":[43,57],"text":"O"},{"id":"an","type":"label","color":"ink","at":[43,74],"text":"A"},{"id":"b","type":"point","at":[72,72],"color":"ink"},{"id":"bn","type":"label","at":[79,69],"text":"B","color":"ink"},{"id":"from-a","type":"point","at":[50,70],"color":"blue"},{"id":"from-b","type":"point","at":[72,72],"color":"blue"},{"id":"a-result","type":"reflect","source":"from-a","axis":[[20,20],[80,80]]},{"id":"b-result","type":"reflect","source":"from-b","axis":[[50,10],[50,90]]},{"id":"arn","type":"label","at":[77,46],"text":"A′","color":"blue"},{"id":"brn","type":"label","at":[20,72],"text":"B′","color":"blue"}]}]

## sym-mirror-vs-turn | 3
### Skill
reflection-versus-turn | Розрізняти образи фігури під час відображення й половини оберту

### Question
На малюнку стрілка спрямована праворуч, а точку намальовано над її хвостом. Порівнюють відображення всього малюнка відносно вертикальної прямої та половину оберту навколо середини стрілки. Чим відрізняються результати?

### Options
a | Напрямком стрілки: лише відображення дає ліворуч
b | Обидва малюнки повністю однакові
c | Під час відображення точка знизу, під час повороту зверху
d | Під час відображення точка зверху, під час повороту знизу

### Answer
d
### Hint
Стежте і за напрямком стрілки, і за боком окремої точки.

### Theory
composition, mirror, turn
### Explanation
Обидва рухи спрямують стрілку ліворуч. Проте під час відображення точка залишиться над хвостом, а половина оберту перенесе її під хвіст. Після відображення точка зверху, після повороту знизу.

### Errors
a | Половина оберту теж спрямовує стрілку ліворуч.
b | Різницю видно за точкою, навіть якщо напрямки стрілок збігатимуться.
c | Переплутано дію відображення й половини оберту на верх і низ.

### Figures
[{"id":"arrow-q","target":"question","description":"Стрілка спрямована праворуч; окрема точка розташована над її хвостом.","shapes":[{"id":"arrow","type":"polygon","color":"ink","dashed":false,"strokeWidth":2.5,"fill":"soft","points":[[20,45],[55,45],[55,35],[75,50],[55,65],[55,55],[20,55]]},{"id":"mark","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[30,65]}]}]

## sym-color-break | 2
### Skill
colored-axis | Перевіряти вісь симетрії візерунка з урахуванням кольорів

### Question
Чотири однакові кружечки стоять у кутах квадрата. Під час суміщення кольори теж мають збігатися. Яка пряма через центр квадрата є віссю симетрії візерунка?

### Options
a | Лише горизонтальна
b | Лише вертикальна
c | Обидві діагоналі
d | Усі чотири лінії: горизонтальна, вертикальна й діагоналі

### Answer
a
### Hint
Порівняйте не лише місця кружечків, а й кольори пар.

### Theory
whole-pattern, mirror, turn
### Explanation
Горизонтальна лінія суміщає верхній червоний із нижнім червоним і верхній синій із нижнім синім. Решта названих ліній міняє місцями різні кольори. Вісь візерунка — лише горизонтальна лінія.

### Errors
b | Вертикальна лінія суміщає червоні кружечки із синіми.
c | Під час відображення по діагоналях деякі червоні й сині кружечки поміняються місцями.
d | Чотири осі є у розташування без кольору, але умова вимагає зберегти кольори.

### Figures
[{"id":"view","target":"question","description":"Чотири кружечки по кутах квадрата: обидва ліві червоні Ч, обидва праві сині С.","shapes":[{"id":"frame","type":"polygon","points":[[25,25],[75,25],[75,75],[25,75]],"color":"muted","strokeWidth":1,"fill":"none"},{"id":"lu","type":"circle","center":[25,75],"radius":7,"color":"red","fill":"red"},{"id":"ld","type":"circle","center":[25,25],"radius":7,"color":"red","fill":"red"},{"id":"ru","type":"circle","center":[75,75],"radius":7,"color":"blue","fill":"blue"},{"id":"rd","type":"circle","center":[75,25],"radius":7,"color":"blue","fill":"blue"},{"id":"ku","type":"label","at":[25,90],"text":"Ч"},{"id":"kd","type":"label","at":[25,10],"text":"Ч"},{"id":"su","type":"label","at":[75,90],"text":"С"},{"id":"sd","type":"label","at":[75,10],"text":"С"}]}]

## sym-border-pattern | 1
### Skill
reflected-pattern | Відновлювати візерунок із клітинок під час відображення відносно прямої

### Question
Зліва направо стоять: червоний круг, синій квадрат, незафарбований трикутник, пропуск, червоний круг. Яку фігуру поставити замість пропуску, щоб показана вертикальна лінія стала віссю симетрії ряду?

### Options
a | Червоний круг
b | Синій квадрат
c | Незафарбований трикутник
d | Синій круг

### Answer
b
### Hint
Знайдіть клітинку, яка суміщається з порожньою під час згинання.

### Theory
whole-pattern, mirror, turn
### Explanation
Порожня четверта клітинка парна другій. Там розташований синій квадрат, який сам зберігається під час вертикального відображення. Потрібно поставити синій квадрат.

### Errors
a | Червоний круг уже утворює крайню пару, а порожня клітинка не крайня.
c | Центральна клітинка не є парою четвертої.
d | Збігу кольору недостатньо: форма має бути квадратом.

### Figures
[{"id":"view","target":"question","description":"П'ять місць ряду: червоний круг Ч, синій квадрат С, трикутник, знак питання, червоний круг Ч. Вісь проходить через середину трикутника.","shapes":[{"id":"c1","type":"circle","center":[14,50],"radius":6,"color":"red","fill":"red"},{"id":"s","type":"polygon","points":[[26,44],[38,44],[38,56],[26,56]],"color":"blue","fill":"blue"},{"id":"t","type":"polygon","points":[[44,44],[56,44],[50,57]]},{"id":"unknown","type":"label","at":[68,50],"text":"?"},{"id":"c2","type":"circle","center":[86,50],"radius":6,"color":"red","fill":"red"},{"id":"l","type":"line","from":[50,22],"to":[50,78],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"k1","type":"label","at":[14,31],"text":"Ч"},{"id":"s1","type":"label","at":[32,31],"text":"С"},{"id":"k2","type":"label","at":[86,31],"text":"Ч"}]}]

## sym-minimum-add | 2
### Skill
complete-two-axes | Знаходити мінімальне доповнення візерунка для двох осей симетрії

### Question
На картатому аркуші позначено центр O і три точки. Потрібна симетрія відносно вертикальної та горизонтальної червоних ліній, що проходять через O. Яке найменше доповнення потрібне?
### Options
a | Одна точка на одну клітинку нижче від O
b | Одна точка на дві клітинки нижче й одну правіше від O
c | Одна точка на дві клітинки нижче від O
d | Дві точки на одну клітинку вище й нижче від O

### Answer
c
### Hint
Окремо перевірте пари для кожної з двох ліній.

### Theory
whole-pattern, mirror, turn
### Explanation
Ліва й права точки вже парні за вертикальною віссю й лежать на горизонтальній. Верхній бракує пари за горизонтальною: дві клітинки нижче від O. Додати одну таку точку достатньо.

### Errors
a | Верхня точка розташована за дві клітинки від O. Точка на одну клітинку нижче не буде її дзеркальною парою.
b | Відстань униз правильна, але зміщення праворуч порушує спільний стовпець дзеркальної пари. Крім того, новій точці бракуватиме пари за вертикальною віссю.
d | Ця нова пара сама симетрична, але початкова точка на дві клітинки вище від O, як і раніше, не має пари на дві клітинки нижче.

### Figures
[{"id":"add-q","target":"question","description":"Три точки: ліворуч, праворуч і зверху від O на однаковій відстані; дві осі проходять через O.","shapes":[{"id":"v0","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,20],"to":[20,80]},{"id":"v1","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[30,20],"to":[30,80]},{"id":"v2","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[40,20],"to":[40,80]},{"id":"v3","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[50,20],"to":[50,80]},{"id":"v4","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[60,20],"to":[60,80]},{"id":"v5","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[70,20],"to":[70,80]},{"id":"v6","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[80,20],"to":[80,80]},{"id":"h0","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,20],"to":[80,20]},{"id":"h1","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,30],"to":[80,30]},{"id":"h2","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,40],"to":[80,40]},{"id":"h3","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,50],"to":[80,50]},{"id":"h4","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,60],"to":[80,60]},{"id":"h5","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,70],"to":[80,70]},{"id":"h6","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,80],"to":[80,80]},{"id":"v","type":"line","color":"red","dashed":true,"strokeWidth":2.5,"from":[50,15],"to":[50,85]},{"id":"h","type":"line","color":"red","dashed":true,"strokeWidth":2.5,"from":[15,50],"to":[85,50]},{"id":"left","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[30,50]},{"id":"right","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[70,50]},{"id":"top","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[50,70]},{"id":"on","type":"label","color":"ink","at":[55,44],"text":"O"}]},{"id":"add-e","target":"explanation","description":"Нижня точка добудовує верхню дзеркальну пару; ліва й права вже утворюють пару.","shapes":[{"id":"v","type":"line","color":"red","dashed":true,"strokeWidth":2.5,"from":[50,15],"to":[50,85]},{"id":"h","type":"line","color":"red","dashed":true,"strokeWidth":2.5,"from":[15,50],"to":[85,50]},{"id":"left","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[30,50]},{"id":"right","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[70,50]},{"id":"top","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[50,70]},{"id":"bottom","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[50,30]},{"id":"on","type":"label","color":"ink","at":[55,44],"text":"O"}]}]

## sym-both | 3
### Skill
colored-transformations | Доповнювати кольоровий візерунок для половини оберту й перевіряти його осьову симетрію

### Question
Візерунок складається з чотирьох однакових кружечків у кутах квадрата. Треба розфарбувати два нижні так, щоб візерунок збігався після половини оберту. Чи буде після цього вертикальна лінія через середину його віссю симетрії?
### Options
a | Нижній лівий червоний, нижній правий синій. Вісь є.
b | Нижній лівий синій, нижній правий червоний. Вісь є.
c | Обидва нижні червоні. Осі немає.
d | Нижній лівий синій, нижній правий червоний. Осі немає.

### Answer
d
### Hint
Спочатку доберіть протилежні пари для повороту, потім окремо перевірте відображення.

### Theory
whole-pattern, mirror, turn
### Explanation
Під час половини оберту верхній лівий переходить у нижній правий, тому той червоний; нижній лівий має бути синім. Вертикальне відображення міняє червоний і синій місцями. Нижній лівий синій, нижній правий червоний; вертикальної осі немає.

### Errors
a | Таке розфарбування дає вертикальні одноколірні пари, але порушує потрібний поворот.
b | Розфарбування для повороту правильне, але вертикальна вісь міняє місцями різні кольори.
c | Нижній лівий має збігатися з верхнім правим синім.

### Figures
[{"id":"colors","target":"question","description":"Чотири кружечки по кутах квадрата: зверху ліворуч червоний Ч, праворуч синій С; нижні незафарбовані зі знаком питання.","shapes":[{"id":"ul","type":"circle","color":"red","dashed":false,"strokeWidth":2.5,"fill":"red","center":[30,70],"radius":9},{"id":"ur","type":"circle","color":"blue","dashed":false,"strokeWidth":2.5,"fill":"blue","center":[70,70],"radius":9},{"id":"ll","type":"circle","color":"ink","dashed":false,"strokeWidth":2.5,"fill":"none","center":[30,30],"radius":9},{"id":"lr","type":"circle","color":"ink","dashed":false,"strokeWidth":2.5,"fill":"none","center":[70,30],"radius":9},{"id":"red","type":"label","color":"ink","at":[30,90],"text":"Ч"},{"id":"blue","type":"label","color":"ink","at":[70,90],"text":"С"},{"id":"unknown-l","type":"label","color":"ink","at":[30,30],"text":"?"},{"id":"unknown-r","type":"label","color":"ink","at":[70,30],"text":"?"}]}]

## sym-pattern-pair | 1
### Skill
colored-axis | Перевіряти вісь симетрії візерунка з урахуванням кольорів

### Question
На малюнку два однакові кружечки по різні боки вертикальної лінії m. Обидва червоні, обидва на одній висоті й однаково далеко від m. Чи збігатиметься весь візерунок під час згинання по m?

### Options
a | Ні, кружечки можна сумістити зміщенням, але згин їх не сумістить
c | Так, увесь візерунок збігатиметься

### Answer
c
### Hint
Простежте контур і колір кожного кружечка.

### Theory
mirror, whole-pattern
### Explanation
Кружечки однакові за розміром і кольором, їхні центри на одній висоті й на рівних відстанях від m. Під час згинання кожен кружечок точно потрапить на інший. Увесь візерунок збігатиметься.

### Errors
a | Зміщення справді може сумістити один кружечок з іншим, але не виключає збігу під час згинання. Тут рівні відстані до m й однакова висота забезпечують дзеркальну пару.

### Figures
[{"id":"view","target":"question","description":"Два однакові червоні кружечки з позначками Ч по різні боки лінії m.","shapes":[{"id":"mirror","type":"line","from":[50,10],"to":[50,90],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"mirror-name","type":"label","at":[56,92],"text":"m"},{"id":"a","type":"circle","center":[25,50],"radius":10,"color":"red","fill":"red"},{"id":"b","type":"reflect","source":"a","axis":[[50,0],[50,100]]},{"id":"ka","type":"label","at":[25,71],"text":"Ч"},{"id":"kb","type":"label","at":[75,71],"text":"Ч"}]}]

## sym-letter-axis | 2
### Skill
exact-letter-axis | Знаходити осі симетрії точного написання літери

### Question
Літеру Е намальовано трьома рівними горизонтальними паличками й однією вертикальною. Які осі симетрії має ця фігура?
### Options
a | Лише горизонтальна
b | Лише вертикальна
c | Горизонтальна й вертикальна
d | Лише діагональна

### Answer
a
### Hint
Перевірте, у що переходять верхня, нижня та ліва палички.

### Theory
mirror, whole-pattern
### Explanation
Горизонтальне відображення міняє верхню й нижню палички місцями, середню та ліву суміщає із самими собою. Під час вертикального відображення ліва паличка перейшла б праворуч, де такої палички немає. Діагональне теж не суміщає малюнок. Вісь одна — горизонтальна.

### Errors
b | Вертикальне відображення потребувало б такої самої вертикальної палички праворуч.
c | Горизонтальна вісь є, але вертикальна порушує збіг лівої палички.
d | Діагональне відображення міняє вертикальні й горизонтальні палички і весь контур Е не збігається.

### Figures
[{"id":"view","target":"question","description":"Літера Е, побудована явно з однієї вертикальної та трьох однакових горизонтальних паличок.","shapes":[{"id":"v","type":"line","from":[30,20],"to":[30,80],"strokeWidth":2.5,"color":"red"},{"id":"top","type":"line","from":[30,80],"to":[70,80],"strokeWidth":2.5},{"id":"middle","type":"line","from":[30,50],"to":[70,50],"strokeWidth":2.5},{"id":"bottom","type":"line","from":[30,20],"to":[70,20],"strokeWidth":2.5}]}]

## sym-shape-axes | 4
### Skill
distinguish-shape-symmetries | Розрізняти осьову й поворотну симетрії заданих фігур

### Question
На малюнку ромб Р, похилий паралелограм П і рівнобедрений трикутник Т. Ромб не квадрат, паралелограм не прямокутник і не ромб. Яка фігура після половини оберту збігатиметься сама із собою, але не має осей симетрії?

### Options
a | Ромб Р
b | Трикутник Т
c | Ромб Р і паралелограм П
d | Паралелограм П

### Answer
d
### Hint
Перевіряйте поворот і відображення окремо: одна властивість не гарантує іншої.

### Theory
turn, mirror, whole-pattern
### Explanation
Паралелограм під час половини оберту міняє протилежні сторони й вершини місцями та збігається із собою. Але відображення в ньому не суміщає всіх сторін: він не прямокутник і не ромб. У ромба осі проходять по діагоналях, а трикутник не збігається після половини оберту. Підходить лише паралелограм П.

### Errors
a | Ромб має дві діагональні осі, тому умова відсутності осей не виконується.
b | Рівнобедрений трикутник має вісь, але половина оберту не повертає його на попереднє місце.
c | Паралелограм підходить, але ромб має діагональні осі. Тому обидві фігури разом вибирати не можна.

### Figures
[{"id":"view","target":"question","description":"Три контури з позначками: Р — вузький ромб, П — похилий паралелограм, Т — рівнобедрений трикутник.","shapes":[{"id":"r","type":"polygon","points":[[15,30],[5,50],[15,70],[25,50]]},{"id":"p","type":"polygon","points":[[38,30],[58,30],[68,70],[48,70]]},{"id":"t","type":"polygon","points":[[80,30],[98,30],[89,70]]},{"id":"rn","type":"label","at":[15,18],"text":"Р"},{"id":"pn","type":"label","at":[53,18],"text":"П"},{"id":"tn","type":"label","at":[89,18],"text":"Т"}]}]

## sym-complete-outline | 3
### Skill
complete-contour | Добудовувати контур фігури відносно заданої осі

### Question
Показано ліву частину контуру візерунка до лінії m. Яку з чотирьох частин потрібно додати праворуч від m, щоб увесь контур мав вісь симетрії m? У всіх варіантах m розташована ліворуч від частини, яку додають.

### Options
a | Малюнок 1
b | Малюнок 2
c | Малюнок 3
d | Малюнок 4

### Answer
b
### Hint
Зіставте всі виступи й відстані до прямої, а не лише загальну висоту.

### Theory
mirror, whole-pattern
### Explanation
Потрібно зберегти висоту кожної сходинки й відкласти таку саму відстань праворуч від m. Ближні вертикальні ділянки будуть за дві клітинки від m, середній виступ — за три. Потрібен контур із такими самими за висотою сходинками, ближніми ділянками за дві клітинки праворуч і середнім виступом за три.

### Errors
a | Верхня й нижня частини мають неправильні відстані до m: це інший контур.
c | Середній виступ розташований на іншій висоті, тому його пара ліворуч не збігатиметься.
d | Увесь доданий контур відсунуто від осі й він не сполучиться з початковими кінцями.

### Figures
[{"id":"view","target":"question","description":"Східчаста ліва частина контуру, обидва кінці на вертикальній m.","shapes":[{"id":"gx-10","type":"line","from":[10,10],"to":[10,90],"color":"muted","strokeWidth":1},{"id":"gy-10","type":"line","from":[10,10],"to":[90,10],"color":"muted","strokeWidth":1},{"id":"gx-20","type":"line","from":[20,10],"to":[20,90],"color":"muted","strokeWidth":1},{"id":"gy-20","type":"line","from":[10,20],"to":[90,20],"color":"muted","strokeWidth":1},{"id":"gx-30","type":"line","from":[30,10],"to":[30,90],"color":"muted","strokeWidth":1},{"id":"gy-30","type":"line","from":[10,30],"to":[90,30],"color":"muted","strokeWidth":1},{"id":"gx-40","type":"line","from":[40,10],"to":[40,90],"color":"muted","strokeWidth":1},{"id":"gy-40","type":"line","from":[10,40],"to":[90,40],"color":"muted","strokeWidth":1},{"id":"gx-50","type":"line","from":[50,10],"to":[50,90],"color":"muted","strokeWidth":1},{"id":"gy-50","type":"line","from":[10,50],"to":[90,50],"color":"muted","strokeWidth":1},{"id":"gx-60","type":"line","from":[60,10],"to":[60,90],"color":"muted","strokeWidth":1},{"id":"gy-60","type":"line","from":[10,60],"to":[90,60],"color":"muted","strokeWidth":1},{"id":"gx-70","type":"line","from":[70,10],"to":[70,90],"color":"muted","strokeWidth":1},{"id":"gy-70","type":"line","from":[10,70],"to":[90,70],"color":"muted","strokeWidth":1},{"id":"gx-80","type":"line","from":[80,10],"to":[80,90],"color":"muted","strokeWidth":1},{"id":"gy-80","type":"line","from":[10,80],"to":[90,80],"color":"muted","strokeWidth":1},{"id":"gx-90","type":"line","from":[90,10],"to":[90,90],"color":"muted","strokeWidth":1},{"id":"gy-90","type":"line","from":[10,90],"to":[90,90],"color":"muted","strokeWidth":1},{"id":"mirror","type":"line","from":[50,10],"to":[50,90],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"mirror-name","type":"label","at":[56,92],"text":"m"},{"id":"left","type":"polyline","points":[[50,20],[30,20],[30,40],[20,40],[20,60],[30,60],[30,80],[50,80]],"strokeWidth":2.5}]},{"id":"option-0","target":"option:a","description":"Додавана східчаста частина 1 праворуч від лінії m. Усередині показано клітинки сітки.","shapes":[{"id":"cell-v-60-40","type":"line","from":[60,40],"to":[60,60],"color":"muted","strokeWidth":1},{"id":"cell-v-70-40","type":"line","from":[70,40],"to":[70,60],"color":"muted","strokeWidth":1},{"id":"cell-h-30-50","type":"line","from":[50,30],"to":[60,30],"color":"muted","strokeWidth":1},{"id":"cell-h-40-50","type":"line","from":[50,40],"to":[60,40],"color":"muted","strokeWidth":1},{"id":"cell-h-50-50","type":"line","from":[50,50],"to":[80,50],"color":"muted","strokeWidth":1},{"id":"cell-h-60-50","type":"line","from":[50,60],"to":[60,60],"color":"muted","strokeWidth":1},{"id":"cell-h-70-50","type":"line","from":[50,70],"to":[60,70],"color":"muted","strokeWidth":1},{"id":"l","type":"line","from":[50,10],"to":[50,90],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"contour","type":"polyline","points":[[50,20],[60,20],[60,40],[80,40],[80,60],[60,60],[60,80],[50,80]],"strokeWidth":2.5}]},{"id":"option-1","target":"option:b","description":"Додавана східчаста частина 2 праворуч від лінії m. Усередині показано клітинки сітки.","shapes":[{"id":"cell-v-60-20","type":"line","from":[60,20],"to":[60,80],"color":"muted","strokeWidth":1},{"id":"cell-v-70-40","type":"line","from":[70,40],"to":[70,60],"color":"muted","strokeWidth":1},{"id":"cell-h-30-50","type":"line","from":[50,30],"to":[70,30],"color":"muted","strokeWidth":1},{"id":"cell-h-40-50","type":"line","from":[50,40],"to":[70,40],"color":"muted","strokeWidth":1},{"id":"cell-h-50-50","type":"line","from":[50,50],"to":[80,50],"color":"muted","strokeWidth":1},{"id":"cell-h-60-50","type":"line","from":[50,60],"to":[70,60],"color":"muted","strokeWidth":1},{"id":"cell-h-70-50","type":"line","from":[50,70],"to":[70,70],"color":"muted","strokeWidth":1},{"id":"l","type":"line","from":[50,10],"to":[50,90],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"contour","type":"polyline","points":[[50,20],[70,20],[70,40],[80,40],[80,60],[70,60],[70,80],[50,80]],"strokeWidth":2.5}]},{"id":"option-2","target":"option:c","description":"Додавана східчаста частина 3 праворуч від лінії m. Усередині показано клітинки сітки.","shapes":[{"id":"cell-v-60-20","type":"line","from":[60,20],"to":[60,80],"color":"muted","strokeWidth":1},{"id":"cell-v-70-60","type":"line","from":[70,60],"to":[70,80],"color":"muted","strokeWidth":1},{"id":"cell-h-30-50","type":"line","from":[50,30],"to":[70,30],"color":"muted","strokeWidth":1},{"id":"cell-h-40-50","type":"line","from":[50,40],"to":[70,40],"color":"muted","strokeWidth":1},{"id":"cell-h-50-50","type":"line","from":[50,50],"to":[70,50],"color":"muted","strokeWidth":1},{"id":"cell-h-60-50","type":"line","from":[50,60],"to":[70,60],"color":"muted","strokeWidth":1},{"id":"cell-h-70-50","type":"line","from":[50,70],"to":[80,70],"color":"muted","strokeWidth":1},{"id":"l","type":"line","from":[50,10],"to":[50,90],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"contour","type":"polyline","points":[[50,20],[70,20],[70,60],[80,60],[80,80],[50,80]],"strokeWidth":2.5}]},{"id":"option-3","target":"option:d","description":"Додавана східчаста частина 4 праворуч від лінії m. Усередині показано клітинки сітки.","shapes":[{"id":"cell-left-edge","type":"line","from":[60,20],"to":[60,80],"color":"muted","strokeWidth":1},{"id":"cell-v-70-20","type":"line","from":[70,20],"to":[70,80],"color":"muted","strokeWidth":1},{"id":"cell-v-80-40","type":"line","from":[80,40],"to":[80,60],"color":"muted","strokeWidth":1},{"id":"cell-h-30-60","type":"line","from":[60,30],"to":[80,30],"color":"muted","strokeWidth":1},{"id":"cell-h-40-60","type":"line","from":[60,40],"to":[80,40],"color":"muted","strokeWidth":1},{"id":"cell-h-50-60","type":"line","from":[60,50],"to":[90,50],"color":"muted","strokeWidth":1},{"id":"cell-h-60-60","type":"line","from":[60,60],"to":[80,60],"color":"muted","strokeWidth":1},{"id":"cell-h-70-60","type":"line","from":[60,70],"to":[80,70],"color":"muted","strokeWidth":1},{"id":"l","type":"line","from":[50,10],"to":[50,90],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"contour","type":"polyline","points":[[60,20],[80,20],[80,40],[90,40],[90,60],[80,60],[80,80],[60,80]],"strokeWidth":2.5}]}]

## sym-undo-move | 4
### Skill
compare-reverse-transformations | Перевіряти різні способи обернення відображення й зміщення

### Question
Трикутник спочатку відобразили відносно нерухомої вертикальної прямої m, потім змістили на дві клітинки праворуч. Щоб повернути трикутник на місце, Петрик пропонує змістити його на дві клітинки ліворуч, а потім відобразити відносно m. Олена пропонує повторити початкові дії, а потім ще раз відобразити трикутник відносно m і змістити на дві клітинки праворуч. Чий спосіб поверне будь-який трикутник на початкове місце?

### Options
a | Лише спосіб Петрика
b | Лише спосіб Олени
c | Обидва способи
d | Жоден зі способів

### Answer
a
### Hint
Простеж за однією вершиною на всіх кроках кожного способу. Після повтору в Олени є ще дві дії.

### Theory
composition, mirror
### Explanation
Петрик зміщує трикутник ліворуч і скасовує початкове зміщення праворуч. Потім відображення повертає кожну вершину на місце. В Олени після першого повтору трикутник також повернеться: друге відображення перетворить перше зміщення праворуч на зміщення ліворуч, а наступне зміщення праворуч його скасує. Але Олена знову відображає і зміщує трикутник. Він опиниться там само, де після початкових дій. Наприклад, вершина на прямій m знову буде на дві клітинки праворуч. Підходить лише спосіб Петрика.

### Errors
b | Після повтору Олена знову виконує початкову пару дій. Петрик скасовує обидві початкові дії у зворотному порядку.
c | Першого повтору Олені вистачило б. Додаткове відображення і зміщення знову переміщують трикутник.
d | Зміщення Петрика ліворуч скасовує початкове зміщення праворуч, а друге відображення скасовує перше.

### Figures
[{"id":"view","target":"question","description":"Прямокутний трикутник на сітці ліворуч від вертикалі m. Нижня сторона займає одну клітинку, вертикальна — дві. Один кут лежить на m.","shapes":[{"id":"gx-10","type":"line","from":[10,10],"to":[10,90],"color":"muted","strokeWidth":1},{"id":"gy-10","type":"line","from":[10,10],"to":[90,10],"color":"muted","strokeWidth":1},{"id":"gx-20","type":"line","from":[20,10],"to":[20,90],"color":"muted","strokeWidth":1},{"id":"gy-20","type":"line","from":[10,20],"to":[90,20],"color":"muted","strokeWidth":1},{"id":"gx-30","type":"line","from":[30,10],"to":[30,90],"color":"muted","strokeWidth":1},{"id":"gy-30","type":"line","from":[10,30],"to":[90,30],"color":"muted","strokeWidth":1},{"id":"gx-40","type":"line","from":[40,10],"to":[40,90],"color":"muted","strokeWidth":1},{"id":"gy-40","type":"line","from":[10,40],"to":[90,40],"color":"muted","strokeWidth":1},{"id":"gx-50","type":"line","from":[50,10],"to":[50,90],"color":"muted","strokeWidth":1},{"id":"gy-50","type":"line","from":[10,50],"to":[90,50],"color":"muted","strokeWidth":1},{"id":"gx-60","type":"line","from":[60,10],"to":[60,90],"color":"muted","strokeWidth":1},{"id":"gy-60","type":"line","from":[10,60],"to":[90,60],"color":"muted","strokeWidth":1},{"id":"gx-70","type":"line","from":[70,10],"to":[70,90],"color":"muted","strokeWidth":1},{"id":"gy-70","type":"line","from":[10,70],"to":[90,70],"color":"muted","strokeWidth":1},{"id":"gx-80","type":"line","from":[80,10],"to":[80,90],"color":"muted","strokeWidth":1},{"id":"gy-80","type":"line","from":[10,80],"to":[90,80],"color":"muted","strokeWidth":1},{"id":"gx-90","type":"line","from":[90,10],"to":[90,90],"color":"muted","strokeWidth":1},{"id":"gy-90","type":"line","from":[10,90],"to":[90,90],"color":"muted","strokeWidth":1},{"id":"mirror","type":"line","from":[50,10],"to":[50,90],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"mirror-name","type":"label","at":[56,92],"text":"m"},{"id":"t","type":"polygon","points":[[40,30],[50,30],[40,50]],"color":"blue","strokeWidth":2.5}]}]

## sym-fold-axis-hole | 4
### Skill
folded-holes | Визначати число отворів після розгортання двічі складеного аркуша

### Question
Аркуш склали навпіл зліва направо, потім зверху вниз. Зробили прокол голкою на останньому горизонтальному згині, далеко від вертикального згину та країв. Скільки різних точок проколу буде після розгортання?

### Options
a | 1
b | 2
c | 3
d | 4

### Answer
b
### Hint
Розгортайте у зворотному порядку й перевіряйте, чи з'являється нове місце на кожному згині.

### Theory
folds, mirror
### Explanation
Під час розкриття горизонтального згину точка на ньому залишається на тому самому місці — друга окрема точка не виникає. Розкриття вертикального згину дає дзеркальну пару, оскільки прокол зроблено далеко від нього. Разом буде дві різні точки.

### Errors
a | Точка нерухома за одного згину, але відображення в іншому дає друге місце.
c | Три не отримуємо: один згин не змінює число місць, інший подвоює його.
d | Чотири було б під час проколу поза обома згинами; тут один із двох кроків не подвоює число різних місць.

### Figures
[{"id":"view","target":"question","description":"Складений аркуш: прокол точно на верхньому горизонтальному згині, правіше від вертикального.","shapes":[{"id":"paper","type":"polygon","points":[[30,20],[80,20],[80,65],[30,65]]},{"id":"v","type":"line","from":[30,20],"to":[30,65],"dashed":true,"strokeWidth":2.5,"color":"red"},{"id":"h","type":"line","from":[30,65],"to":[80,65],"dashed":true,"strokeWidth":2.5,"color":"red"},{"id":"hole","type":"point","at":[60,65]},{"id":"hn","type":"label","at":[60,80],"text":"прокол"}]}]

## sym-orbit-closure | 5
### Skill
close-combined-pattern | Знаходити мінімальне доповнення для відображення й чверті оберту

### Question
На сітці показано дві точки візерунка. Додайте такі самі точки, щоб візерунок збігався із собою і після чверті оберту навколо O, і після відображення відносно вертикальної прямої через O. Яку найменшу кількість точок треба додати? O позначає центр повороту.

### Options
a | 6
b | 8
c | 10
d | 12

### Answer
c
### Hint
Знайдіть усі обов'язкові місця кожної початкової точки. Нові точки теж мають відповідати обом вимогам; однакові місця рахуйте один раз.

### Theory
mirror, turn, minimal-completion
### Explanation
Почнімо з точки, яка на одну клітинку правіше та на дві вище від O. Три послідовні повороти на чверть оберту дають ще три положення. Відображення всіх чотирьох положень дають чотири нові. Для цієї точки треба додати сім. Точка на три клітинки праворуч від O під час поворотів дає ще три положення: вгорі, ліворуч і внизу. Відображення нових місць для неї не додає. Дві групи не перетинаються. Мінімум — сім плюс три, тобто десять точок. На малюнку додані точки позначено синім.

### Errors
a | Так вийде, якщо врахувати лише повороти двох точок і пропустити місця, які додає відображення.
b | Для двох початкових точок потрібні групи різного розміру: вісім і чотири місця. Два місця вже зайняті початковими точками.
d | Дванадцять — загальна кількість точок готового візерунка. Дві точки вже є, тому додати треба десять.

### Figures
[{"id":"view","target":"question","description":"Дві точки на сітці: одна на клітинку праворуч і дві вгору від O, друга на три клітинки праворуч. Вертикаль проходить через O.","shapes":[{"id":"gx-10","type":"line","from":[10,10],"to":[10,90],"color":"muted","strokeWidth":1},{"id":"gy-10","type":"line","from":[10,10],"to":[90,10],"color":"muted","strokeWidth":1},{"id":"gx-20","type":"line","from":[20,10],"to":[20,90],"color":"muted","strokeWidth":1},{"id":"gy-20","type":"line","from":[10,20],"to":[90,20],"color":"muted","strokeWidth":1},{"id":"gx-30","type":"line","from":[30,10],"to":[30,90],"color":"muted","strokeWidth":1},{"id":"gy-30","type":"line","from":[10,30],"to":[90,30],"color":"muted","strokeWidth":1},{"id":"gx-40","type":"line","from":[40,10],"to":[40,90],"color":"muted","strokeWidth":1},{"id":"gy-40","type":"line","from":[10,40],"to":[90,40],"color":"muted","strokeWidth":1},{"id":"gx-50","type":"line","from":[50,10],"to":[50,90],"color":"muted","strokeWidth":1},{"id":"gy-50","type":"line","from":[10,50],"to":[90,50],"color":"muted","strokeWidth":1},{"id":"gx-60","type":"line","from":[60,10],"to":[60,90],"color":"muted","strokeWidth":1},{"id":"gy-60","type":"line","from":[10,60],"to":[90,60],"color":"muted","strokeWidth":1},{"id":"gx-70","type":"line","from":[70,10],"to":[70,90],"color":"muted","strokeWidth":1},{"id":"gy-70","type":"line","from":[10,70],"to":[90,70],"color":"muted","strokeWidth":1},{"id":"gx-80","type":"line","from":[80,10],"to":[80,90],"color":"muted","strokeWidth":1},{"id":"gy-80","type":"line","from":[10,80],"to":[90,80],"color":"muted","strokeWidth":1},{"id":"gx-90","type":"line","from":[90,10],"to":[90,90],"color":"muted","strokeWidth":1},{"id":"gy-90","type":"line","from":[10,90],"to":[90,90],"color":"muted","strokeWidth":1},{"id":"mirror","type":"line","from":[50,10],"to":[50,90],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"o","type":"point","at":[50,50],"color":"muted"},{"id":"o-name","type":"label","at":[46,58],"text":"O"},{"id":"a","type":"point","at":[60,70]},{"id":"b","type":"point","at":[80,50]}]},{"id":"orbit-solution","target":"explanation","description":"Готовий візерунок збігається після чверті оберту й відображення. Синім позначено десять доданих точок; дві початкові точки й центр O збережено.","shapes":[{"id":"gx-10","type":"line","from":[10,10],"to":[10,90],"color":"muted","strokeWidth":1},{"id":"gy-10","type":"line","from":[10,10],"to":[90,10],"color":"muted","strokeWidth":1},{"id":"gx-20","type":"line","from":[20,10],"to":[20,90],"color":"muted","strokeWidth":1},{"id":"gy-20","type":"line","from":[10,20],"to":[90,20],"color":"muted","strokeWidth":1},{"id":"gx-30","type":"line","from":[30,10],"to":[30,90],"color":"muted","strokeWidth":1},{"id":"gy-30","type":"line","from":[10,30],"to":[90,30],"color":"muted","strokeWidth":1},{"id":"gx-40","type":"line","from":[40,10],"to":[40,90],"color":"muted","strokeWidth":1},{"id":"gy-40","type":"line","from":[10,40],"to":[90,40],"color":"muted","strokeWidth":1},{"id":"gx-50","type":"line","from":[50,10],"to":[50,90],"color":"muted","strokeWidth":1},{"id":"gy-50","type":"line","from":[10,50],"to":[90,50],"color":"muted","strokeWidth":1},{"id":"gx-60","type":"line","from":[60,10],"to":[60,90],"color":"muted","strokeWidth":1},{"id":"gy-60","type":"line","from":[10,60],"to":[90,60],"color":"muted","strokeWidth":1},{"id":"gx-70","type":"line","from":[70,10],"to":[70,90],"color":"muted","strokeWidth":1},{"id":"gy-70","type":"line","from":[10,70],"to":[90,70],"color":"muted","strokeWidth":1},{"id":"gx-80","type":"line","from":[80,10],"to":[80,90],"color":"muted","strokeWidth":1},{"id":"gy-80","type":"line","from":[10,80],"to":[90,80],"color":"muted","strokeWidth":1},{"id":"gx-90","type":"line","from":[90,10],"to":[90,90],"color":"muted","strokeWidth":1},{"id":"gy-90","type":"line","from":[10,90],"to":[90,90],"color":"muted","strokeWidth":1},{"id":"mirror","type":"line","from":[50,10],"to":[50,90],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"o","type":"point","at":[50,50],"color":"muted"},{"id":"o-name","type":"label","at":[46,58],"text":"O"},{"id":"a","type":"point","at":[60,70]},{"id":"b","type":"point","at":[80,50]},{"id":"added-1","type":"point","at":[30,60],"color":"blue"},{"id":"added-2","type":"point","at":[40,30],"color":"blue"},{"id":"added-3","type":"point","at":[70,40],"color":"blue"},{"id":"added-4","type":"point","at":[40,70],"color":"blue"},{"id":"added-5","type":"point","at":[30,40],"color":"blue"},{"id":"added-6","type":"point","at":[60,30],"color":"blue"},{"id":"added-7","type":"point","at":[70,60],"color":"blue"},{"id":"added-8","type":"point","at":[50,80],"color":"blue"},{"id":"added-9","type":"point","at":[20,50],"color":"blue"},{"id":"added-10","type":"point","at":[50,20],"color":"blue"}]}]

## sym-pattern-reverse | 3
### Skill
distinguish-pattern-invariance | Перевіряти, які симетрії зберігаються після зміни візерунка

### Question
На малюнку чотири однакові кружечки в кутах квадрата. Обидва червоні кружечки перефарбували в синій. Як змінилося число осей симетрії візерунка? Враховуй колір до й після перефарбування.

### Options
a | Було 0, стало 4
b | Було 2, стало 2
c | Було 4, стало 4
d | Було 2, стало 4

### Answer
d
### Hint
Перевірте чотири лінії квадрата до зміни, а потім окремо після неї.

### Theory
whole-pattern, mirror, turn
### Explanation
До зміни обидві діагоналі зберігали кольори: одна залишала червоні на місці й міняла сині, інша навпаки. Вертикаль і горизонталь міняли місцями різні кольори, тому осей було дві. Після перефарбування всі чотири кружечки сині: підходять обидві діагоналі, вертикаль і горизонталь. Було дві, стало чотири.

### Errors
a | До перефарбування вже існували діагональні осі, тому осей було не нуль.
b | Після перефарбування зникає відмінність кольорів, що заважала вертикальній і горизонтальній осям.
c | До перефарбування вертикальна й горизонтальна лінії переводили червоний кружечок у синій і не були осями.

### Figures
[{"id":"view","target":"question","description":"Чотири кружечки по кутах квадрата: червоні Ч по одній діагоналі, сині С по іншій.","shapes":[{"id":"r","type":"circle","center":[25,75],"radius":7,"color":"red","fill":"red"},{"id":"rr","type":"rotate","source":"r","center":[50,50],"angle":180},{"id":"b","type":"circle","center":[75,75],"radius":7,"color":"blue","fill":"blue"},{"id":"bb","type":"rotate","source":"b","center":[50,50],"angle":180},{"id":"r1","type":"label","at":[25,90],"text":"Ч"},{"id":"r2","type":"label","at":[75,10],"text":"Ч"},{"id":"b1","type":"label","at":[75,90],"text":"С"},{"id":"b2","type":"label","at":[25,10],"text":"С"}]}]

# Theory Library
## mirror | Як знайти дзеркальну пару
### Body
Уявіть дзеркало, що стоїть на аркуші в клітинку. Лінія, уздовж якої стоїть дзеркало, допомагає зрозуміти відображення на площині. Точка та її відображення розташовані по різні боки цієї прямої на однаковій відстані від неї. Якщо сполучити їх відрізком, пряма перетне його посередині й під прямим кутом. Так можна перевірити пару, навіть якщо малюнок виглядає незвично.

![figure:mirror-pair]

На малюнку A і B — дзеркальна пара відносно лінії m. Пунктир показує однакову відстань до прямої. Під час відображення відносно вертикальної прямої точка залишається в тому самому ряду, але лівий і правий боки міняються місцями. Під час відображення відносно горизонтальної прямої зберігається місце по горизонталі, а верх міняється з низом. Точка прямо на прямій залишається на місці: відстань до неї дорівнює нулю.

#### Від однієї точки до фігури
Щоб відобразити візерунок, знаходять пару для кожної його точки або клітинки. Розміри, довжини й сусідство зберігаються. Але відображення не є звичайним зміщенням: у стрілки, літери або сходинки може змінитися напрямок «ліворуч–праворуч».

Наприклад, якщо клітинка стоїть на три клітинки вище від горизонтальної прямої, її пара буде на три клітинки нижче в тому самому стовпці. Спочатку знайдіть пряму відображення, потім порахуйте відстань до неї по перпендикуляру. Під час відображення відносно похилої прямої рахувати лише ряди або лише стовпці недостатньо: однаковою має бути найкоротша відстань до лінії.

**Вісь симетрії** — пряма, під час відображення відносно якої весь візерунок збігається сам із собою. Рівність двох площ по боках лінії ще не доводить цього. Перевірте кожну характерну деталь і межу, а не лише одну точку, що вдало збіглася.

#### Відрізок і коло
У відрізка спочатку знаходять образи обох кінців і сполучають їх. Кінець на прямій залишається нерухомим; перетин відрізка з прямою не означає, що весь відрізок залишиться на місці.

Радіус кола — відстань від його центра до будь-якого місця на круглому контурі. Під час відображення центр переходить у дзеркальне місце, а радіус зберігається, тому що відображення не розтягує малюнок. Так можна побудувати весь круглий контур, не відображаючи кожну його точку окремо.

### Figures
[{"id":"mirror-pair","description":"Точки A і B на однаковій відстані по різні боки вертикальної прямої m.","shapes":[{"id":"axis","type":"line","color":"red","dashed":true,"strokeWidth":2.5,"from":[50,15],"to":[50,85]},{"id":"a","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[25,55]},{"id":"b","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[75,55.000000000000014]},{"id":"distance","type":"line","color":"ink","dashed":true,"strokeWidth":1.5,"from":[25,55],"to":[75,55]},{"id":"an","type":"label","color":"ink","at":[25,66],"text":"A"},{"id":"bn","type":"label","color":"ink","at":[75,66],"text":"B"},{"id":"ln","type":"label","color":"ink","at":[55,90],"text":"m"}]}]

## turn | Поворот: центр, напрямок і частина оберту
### Body
Під час повороту кожна точка рухається навколо одного **центра** й залишається від нього на попередній відстані. Сам центр залишається нерухомим. Тому перед поворотом потрібно знати три речі: центр, напрямок і величину повороту. Без них команда «поверни» не визначає нового малюнка.

![figure:turn-pair]

На малюнку A повертається навколо O на чверть оберту проти годинникової стрілки й потрапляє в B. Пунктирні відрізки OA і OB рівні. Кінець відрізка не можна просто змістити вгору: повертається його напрямок, а не лише місце на аркуші.

#### Частини повного кола
Чверть оберту — один із чотирьох однакових поворотів, з яких утворюється повне коло. Половина — два такі повороти. Під час половини оберту образ лежить навпроти початкової точки, а центр — посередині між ними. Якщо поміняти місцями центр і точку, що рухається, отримаємо інше місце: ці ролі не взаємозамінні.

Кілька поворотів навколо одного центра зручно виконувати по черзі, стежачи за однією позначкою. Два повороти на чверть в один бік дають половину. Якщо напрямки різні, один поворот може скасувати інший. Для різних центрів це просте додавання частин оберту вже не описує всього руху.

Фігура має поворотну симетрію, коли після вказаного повороту збігається зі своїм попереднім місцем. Збігу одного контуру недостатньо, якщо всередині є колір або позначка. Перевіряти треба весь малюнок.

### Figures
[{"id":"turn-pair","description":"Поворот точки A навколо O на чверть оберту проти годинникової стрілки приводить до точки B.","shapes":[{"id":"o","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[50,50]},{"id":"a","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[80,50]},{"id":"b","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[50,80]},{"id":"oa","type":"line","color":"ink","dashed":true,"strokeWidth":1.5,"from":[50,50],"to":[80,50]},{"id":"ob","type":"line","color":"ink","dashed":true,"strokeWidth":1.5,"from":[50,50],"to":[50,80]},{"id":"arc","type":"arc","color":"ink","dashed":false,"strokeWidth":1.5,"center":[50,50],"radius":20,"start":0,"end":90},{"id":"on","type":"label","color":"ink","at":[43,43],"text":"O"},{"id":"an","type":"label","color":"ink","at":[86,50],"text":"A"},{"id":"bn","type":"label","color":"ink","at":[50,90],"text":"B"}]}]

## whole-pattern | Симетрія стосується всього візерунка
### Body
Коли кажуть «малюнок збігся», мають збігтися всі важливі ознаки: контур, положення частин, колір, отвори й позначки. Порожній квадрат і такий самий квадрат із малюнком усередині можуть мати різне число симетрій. Назва фігури або літери не замінює перевірки її точного написання чи контуру.

Зручно вибирати одну помітну деталь і шукати, куди вона має перейти. Під час відображення шукають дзеркальну пару; під час половини оберту — протилежне місце відносно центра. Якщо там інша деталь або інший колір, збігу немає, навіть якщо зовнішній контур підійшов.

#### Як добудовувати без зайвих деталей
Позначте всі місця, у які переходять уже наявні частини за кожного потрібного руху. Додавайте відсутні пари, потім перевірте додані деталі тими самими рухами. Деякі точки вже лежать на осі або в центрі: для них не потрібна нова окрема копія в тому самому місці. Це допомагає знайти найменше доповнення.

У симетричному ряду порівнюють місця на однаковій відстані від середини. Центральний малюнок також має збігатися з власним відображенням. Якщо по краях стоять однакові картинки, а середина не підходить, увесь ряд іще не симетричний.

Осьова й поворотна симетрії — різні вимоги. Візерунок може збігтися після половини оберту, але не після відображення, або навпаки. Якщо потрібні дві симетрії, перевіряють обидві окремо. Для різнокольорового візерунка переносити лише форму без кольору не можна, коли колір включено в умову.

На прикладі нижче контурний квадрат сам по собі симетричний, але єдина позначка в одному куті порушує вертикальну вісь. Під час перевірки не можна відкидати деталі.

![figure:marked-square]

Для точних багатокутників корисно розрізняти властивості. Ромб має чотири рівні сторони: його діагоналі є осями, а половина оберту суміщає його із собою. У паралелограма протилежні сторони паралельні й рівні; він збігається після половини оберту. Якщо він не прямокутник і не ромб, осей у нього немає. У рівнобедреного трикутника дві бічні сторони рівні і є вісь через вершину й середину основи, але половина оберту з ним не збігається. Перевіряти ці твердження треба за точним контуром, а не за назвою схожої картинки.

### Figures
[{"id":"marked-square","description":"Квадрат, вертикальна лінія через середину й одна точка біля лівого верхнього кута.","shapes":[{"id":"sq","type":"polygon","points":[[20,20],[80,20],[80,80],[20,80]]},{"id":"v","type":"line","from":[50,10],"to":[50,90],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"mark","type":"point","at":[30,70]}]}]

## composition | Два рухи: чому важливий порядок
### Body
Коли рухи виконують поспіль, другий діє на вже отриманий малюнок. Зручно стежити за однією точкою з позначкою: спочатку знайти перше нове місце, потім рухати саме його. Повертатися до початкової точки для другого кроку — означає розв'язувати іншу задачу.

Два відображення відносно однієї й тієї самої прямої повертають початковий малюнок. Перше міняє місцями кожну дзеркальну пару, друге міняє її назад. Це правильно і для точок на прямій: вони обидва рази залишаються на місці.

#### Дві прямі, що перетинаються
Два відображення відносно вертикальної та горизонтальної прямих, що перетинаються, міняють і ліве з правим, і верх із низом. Такий результат збігається з половиною оберту навколо їхнього перетину. Але для прямих, що перетинаються під іншим кутом, порядок може дати різні повороти. Спочатку намалюйте проміжне місце й перевірте обидві послідовності.

Порівнюючи відображення й поворот, вибирайте малюнок із кількома розрізнюваними деталями. Одна стрілка може в обох випадках бути спрямованою в той самий бік, але позначка збоку буде в різних місцях. Збіг однієї деталі не доводить однаковості рухів для всього візерунка.

Корисна перевірка — взяти точку на одній із прямих. Відображення відносно неї спочатку нічого не змінює, але відображення відносно другої прямої може відвести точку з першої лінії. Тому перестановка кроків не обов'язково зберігає результат. Ці міркування використовують конкретні рухи, а не правило «дві дії завжди можна поміняти місцями».

![figure:two-mirrors]

Тут A спочатку переходить через вертикальну лінію в B, а потім через горизонтальну в C. O розташована посередині між A і C: обидва відображення разом дають півоберт. Ця схема стосується двох перпендикулярних дзеркал.

#### Як скасувати послідовність
Останній рух скасовують першим. Якщо малюнок спочатку відобразили, потім змістили, спочатку треба скасувати зміщення, потім виконати відображення відносно тієї самої прямої. Перевіряйте і місце, і орієнтацію.

У півобертів теж важливе положення центрів. Якщо центр другого півоберту змістити, кінцеве місце зміститься на подвоєну відстань між старим і новим центрами. До центра додається одна така частина шляху й після нього ще одна; напрямок зміщення результату збігається з напрямком перенесення другого центра.

#### Як змінюється пряма відображення
Спочатку відобразіть малюнок відносно першої прямої, потім відносно другої й ще раз відносно першої. Разом ці три кроки дають одне відображення відносно тієї прямої, в яку перша переводить другу. Перший і останній кроки змінюють положення всієї схеми, зокрема нахил другої прямої. Наприклад, горизонтальне відображення змінює нахил діагоналі квадрата на протилежний. Якщо кожне з трьох використаних відображень зберігає візерунок, його зберігає й відображення відносно отриманої прямої. Це властивість усіх точок, а збіг однієї пробної точки слугує лише ілюстрацією.

### Figures
[{"id":"two-mirrors","description":"Точки A, B і C послідовно у трьох чвертях відносно перпендикулярних ліній через O.","shapes":[{"id":"v","type":"line","from":[50,10],"to":[50,90],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"h","type":"line","from":[10,50],"to":[90,50],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"o","type":"point","at":[50,50]},{"id":"on","type":"label","at":[57,44],"text":"O"},{"id":"a","type":"point","at":[25,75]},{"id":"a-name","type":"label","at":[25,84],"text":"A"},{"id":"b","type":"point","at":[75,75]},{"id":"bn","type":"label","at":[75,87],"text":"B"},{"id":"c","type":"point","at":[75,25]},{"id":"cn","type":"label","at":[75,14],"text":"C"},{"id":"ab","type":"arrow","from":[30,75],"to":[70,75],"strokeWidth":2.5},{"id":"bc","type":"arrow","from":[75,70],"to":[75,30],"strokeWidth":2.5}]}]

## folds | Що відбувається з отворами під час розгортання
### Body
Під час розгортання аркуша місце в складеній половині отримує пару по інший бік лінії згину. Якщо прокол зроблено крізь кілька шарів, потрібно простежити, куди потрапляє кожен шар на повному аркуші. Лічба шарів допомагає, але збіги біля згинів потребують окремої перевірки.

Почніть з останнього згину й розгортайте аркуш у зворотному порядку. На кожному кроці переносьте всі отримані отвори дзеркально відносно щойно розкритої лінії. Малюнок на повному аркуші має мати пари за тими згинами, які створили ці копії.

#### Коли число подвоюється
Якщо отвір не лежить на лінії згину, що розкривається, він і його відображення займають різні місця. Тоді на цьому кроці число різних отворів подвоюється. Якщо отвір лежить на згині, його відображення збігається з ним самим: рахувати дві різні точки не можна. Прокол біля краю або розріз через межу теж може потребувати іншого міркування.

Наприклад, після одного звичайного згину прокол далеко від лінії дасть дзеркальну пару. Щоб розглянути кілька згинів, намалюйте місця після кожного розкриття, а не запам'ятовуйте окреме число для будь-якого випадку. Умови «поза згинами» й «усередині аркуша» потрібні саме для розрізнення отриманих місць.

Задача про згини перевіряє збереження відстаней і послідовність відображень. Товщина паперу й розмір отвору зазвичай несуттєві в ідеальній схемі; якщо вони можуть змусити отвори зливатися, це має бути уточнено в умові.

На схемі показано повний аркуш після розгортання: чотири місця поза згинами й два місця на горизонтальному згині. Це дві різні ситуації, а не шість проколів від одного отвору.

![figure:fold-cases]

### Figures
[{"id":"fold-cases","description":"Аркуш із двома перпендикулярними згинами: чотири кружечки поза згинами й дві точки на горизонтальному.","shapes":[{"id":"paper","type":"polygon","points":[[10,10],[90,10],[90,90],[10,90]]},{"id":"v","type":"line","from":[50,10],"to":[50,90],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"h","type":"line","from":[10,50],"to":[90,50],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"hole","type":"circle","center":[27,73],"radius":2},{"id":"h1","type":"reflect","source":"hole","axis":[[50,0],[50,100]]},{"id":"h2","type":"reflect","source":"hole","axis":[[0,50],[100,50]]},{"id":"h3","type":"reflect","source":"h1","axis":[[0,50],[100,50]]},{"id":"a","type":"point","at":[27,50]},{"id":"ar","type":"reflect","source":"a","axis":[[50,0],[50,100]]}]}]

## minimal-completion | Як доповнити візерунок і не порахувати одну точку двічі
### Body
Якщо візерунок має збігатися після кількох рухів, однієї перевірки початкових деталей мало. Нова деталь теж має отримати всі потрібні пари. Зручно почати з однієї точки, виконати потрібний рух, потім повторювати рухи для кожного нового місця, доки нових місць не залишиться.

![figure:four-places]

На схемі точка праворуч від O після чвертей оберту послідовно переходить угору, ліворуч і вниз. Чотири місця замикаються: наступний поворот поверне початкове. Відображення відносно вертикальної прямої нових місць для такої групи вже не створює. Якщо початкова точка стояла не на горизонталі, не на вертикалі й не на діагоналі через O, відображення відносно вертикалі може додати іншу четвірку. Це потрібно перевірити, а не завжди множити число на два.

#### Чому доповнення мінімальне
Кожне знайдене місце обов'язкове: без нього якийсь із потрібних рухів не сумістить візерунок із собою. Коли всі місця додано й подальші перевірки нічого нового не дають, доповнення достатньо. Тому число доданих деталей дорівнює числу різних обов'язкових місць мінус число вже наявних. Однакове місце не можна рахувати двічі, навіть якщо до нього привели різні рухи.

Для виправлення стрілок корисно розділити клітинки на групи, які переходять одна в одну. В одній групі напрямки мають узгоджуватися з поворотом. Можна спробувати чотири напрямки першої стрілки й подивитися, скільки решти вдасться зберегти. Центральна клітинка потребує окремої перевірки: вона залишається на місці, але намальована в ній стрілка все одно змінює напрямок.

Якщо потрібна рівно одна вісь, недостатньо зберегти вибрану. Треба перевірити й решту можливих осей: нове доповнення може створити зайву симетрію. Мінімальне доповнення, будь-яке допустиме доповнення й доповнення з рівно однією віссю — різні вимоги.

### Figures
[{"id":"four-places","description":"Чотири однакові точки праворуч, зверху, ліворуч і знизу від O; дуга сполучає напрямки праворуч і вгору.","shapes":[{"id":"o","type":"point","at":[50,50]},{"id":"on","type":"label","at":[58,43],"text":"O"},{"id":"p","type":"point","at":[80,50]},{"id":"p1","type":"rotate","source":"p","center":[50,50],"angle":90},{"id":"p2","type":"rotate","source":"p1","center":[50,50],"angle":90},{"id":"p3","type":"rotate","source":"p2","center":[50,50],"angle":90},{"id":"a","type":"arc","center":[50,50],"radius":22,"start":0,"end":90}]}]

