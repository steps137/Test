---
title: "Симметрия · Начальная школа"
format: "adaptive-cards-v6"
subject: "Математика"
topic: "Симметрия"
education_level: "Начальная школа"
---
# reflection | Отражение
## sym-fold-axis | 1
### Skill
reflection-axis | Проверять совпадение фигуры при сгибании относительно предложенной прямой
### Question
На рисунке прямоугольник шире, чем выше. Через середины его верхней и нижней сторон проведена прямая. Если согнуть бумагу по этой прямой, совпадут ли две половины прямоугольника целиком?
### Options
a | Да, обе половины совпадут целиком
b | Нет, такой сгиб совмещает половины только у квадрата
### Answer
a
### Hint
Представьте, куда попадут угол и длинная сторона одной половины при сгибании.
### Theory
mirror
### Explanation
У прямоугольника противоположные стороны равны, а прямая проходит посередине ширины. При сгибании левая граница попадёт на правую; верхние и нижние края совместятся. Половины прямоугольника совпадут целиком.
### Errors
b | Равенство соседних сторон не требуется: сгиб проходит посередине ширины прямоугольника и совмещает все точки левой и правой половин.
### Figures
[{"id":"fold","target":"question","description":"Прямоугольник шире, чем выше; пунктир проходит через середины верхней и нижней сторон.","shapes":[{"id":"rectangle","type":"polygon","color":"ink","dashed":false,"strokeWidth":2.5,"fill":"soft","points":[[15,30],[85,30],[85,70],[15,70]]},{"id":"axis","type":"line","color":"red","dashed":true,"strokeWidth":2.5,"from":[50,15],"to":[50,85]}]}]

## sym-point-image | 2
### Skill
reflected-point | Определять положение точки при отражении относительно прямой
### Question
На клетчатом рисунке точка A находится на две клетки левее вертикального зеркала и на одну клетку выше точки O. Где окажется её отражение?
### Options
a | На две клетки правее зеркала и на одну ниже O
b | На одну клетку правее зеркала и на две выше O
c | На две клетки правее зеркала и на одну выше O
d | На две клетки левее зеркала и на одну выше O
### Answer
c
### Hint
Отдельно проверьте, какое расстояние зеркало сохраняет и в какую сторону меняет положение.
### Theory
mirror
### Explanation
Отражение переносит A на другую сторону на две клетки, не меняя высоты. Оно будет на две клетки правее зеркала и на одну клетку выше O.
### Errors
a | Вертикальное зеркало не меняет верх на низ.
b | Расстояния по горизонтали и вертикали не переставляются.
d | Это исходная точка, она ещё не перенесена через зеркало.
### Figures
[{"id":"point-q","target":"question","description":"Клетчатый лист: A на две клетки левее вертикальной линии и одну выше O.","shapes":[{"id":"v0","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,20],"to":[20,80]},{"id":"v1","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[30,20],"to":[30,80]},{"id":"v2","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[40,20],"to":[40,80]},{"id":"v3","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[50,20],"to":[50,80]},{"id":"v4","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[60,20],"to":[60,80]},{"id":"v5","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[70,20],"to":[70,80]},{"id":"v6","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[80,20],"to":[80,80]},{"id":"h0","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,20],"to":[80,20]},{"id":"h1","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,30],"to":[80,30]},{"id":"h2","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,40],"to":[80,40]},{"id":"h3","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,50],"to":[80,50]},{"id":"h4","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,60],"to":[80,60]},{"id":"h5","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,70],"to":[80,70]},{"id":"h6","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,80],"to":[80,80]},{"id":"axis","type":"line","color":"red","dashed":true,"strokeWidth":2.5,"from":[50,15],"to":[50,85]},{"id":"a","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[30,60]},{"id":"o","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[50,50]},{"id":"an","type":"label","color":"ink","at":[26,66],"text":"A"},{"id":"on","type":"label","color":"ink","at":[55,44],"text":"O"}]},{"id":"point-e","target":"explanation","description":"Исходная точка A и её отражение A′ на той же высоте по разные стороны вертикальной оси.","shapes":[{"id":"axis","type":"line","color":"red","dashed":true,"strokeWidth":2.5,"from":[50,15],"to":[50,85]},{"id":"a","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[30,60]},{"id":"ar","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[70,60]},{"id":"pair","type":"line","color":"muted","dashed":true,"strokeWidth":1,"from":[30,60],"to":[70,60]},{"id":"o","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[50,50]},{"id":"an","type":"label","color":"ink","at":[25,68],"text":"A"},{"id":"arn","type":"label","color":"ink","at":[75,68],"text":"A′"},{"id":"on","type":"label","color":"ink","at":[55,44],"text":"O"}]}]

## sym-on-axis | 1
### Skill
reflected-point | Определять положение точки при отражении относительно прямой
### Question
Точка нарисована точно на прямой сгиба. Что произойдёт с её местом при отражении относительно этой прямой?
### Options
a | Перейдёт на другую сторону прямой.
b | Останется на том же месте.
### Answer
b
### Hint
—
### Theory
mirror
### Explanation
Точка лежит на прямой, поэтому её расстояние до неё равно нулю. Отражённая точка совпадает с исходной. Точка останется на том же месте.
### Errors
a | Точка на прямой имеет нулевое расстояние до неё, поэтому другой точки по ту сторону для неё не требуется.
### Figures
[{"id":"view","target":"question","description":"Точка A лежит на пунктирной линии l.","shapes":[{"id":"mirror","type":"line","from":[50,10],"to":[50,90],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"mirror-name","type":"label","at":[56,92],"text":"l"},{"id":"a","type":"point","at":[50,52]},{"id":"a-name","type":"label","at":[61,52],"text":"A"}]}]

## sym-half-shape | 2
### Skill
reflected-pattern | Восстанавливать клеточный узор при отражении относительно прямой
### Question
Слева от вертикальной линии нарисована половина клеточного узора: в верхнем ряду закрашены две ближайшие к линии клетки, в нижнем — одна ближайшая. Справа пока пусто. Как достроить узор симметрично?
### Options
a | Справа закрасить одну клетку сверху и две снизу
b | Справа закрасить только две клетки сверху
c | Справа закрасить две клетки сверху и одну снизу, оставив у линии пустой столбец
d | Справа закрасить две ближайшие клетки сверху и одну ближайшую снизу
### Answer
d
### Hint
Сопоставляйте клетки одного ряда по расстоянию от линии.
### Theory
mirror
### Explanation
Две верхние клетки должны получить две пары в том же верхнем ряду; нижняя — одну пару в нижнем. Пустой столбец нарушил бы расстояния. Справа нужны две ближайшие клетки сверху и одна ближайшая снизу.
### Errors
a | Верх и низ при таком отражении не меняются местами.
b | Нижняя исходная клетка останется без пары.
c | Пары должны начинаться у линии, как и исходные клетки.
### Figures
[{"id":"view","target":"question","description":"Два ряда клеток и вертикальная линия: слева сверху закрашены две клетки у линии, снизу одна; справа пусто.","shapes":[{"id":"gx-20","type":"line","from":[20,20],"to":[20,80],"color":"muted","strokeWidth":1},{"id":"gy-20","type":"line","from":[20,20],"to":[80,20],"color":"muted","strokeWidth":1},{"id":"gx-35","type":"line","from":[35,20],"to":[35,80],"color":"muted","strokeWidth":1},{"id":"gy-35","type":"line","from":[20,35],"to":[80,35],"color":"muted","strokeWidth":1},{"id":"gx-50","type":"line","from":[50,20],"to":[50,80],"color":"muted","strokeWidth":1},{"id":"gy-50","type":"line","from":[20,50],"to":[80,50],"color":"muted","strokeWidth":1},{"id":"gx-65","type":"line","from":[65,20],"to":[65,80],"color":"muted","strokeWidth":1},{"id":"gy-65","type":"line","from":[20,65],"to":[80,65],"color":"muted","strokeWidth":1},{"id":"gx-80","type":"line","from":[80,20],"to":[80,80],"color":"muted","strokeWidth":1},{"id":"gy-80","type":"line","from":[20,80],"to":[80,80],"color":"muted","strokeWidth":1},{"id":"l","type":"line","from":[50,15],"to":[50,85],"dashed":true,"strokeWidth":2.5,"color":"red"},{"id":"u1","type":"polygon","points":[[35,50],[50,50],[50,65],[35,65]],"fill":"blue","color":"blue"},{"id":"u2","type":"polygon","points":[[20,50],[35,50],[35,65],[20,65]],"fill":"blue","color":"blue"},{"id":"l1","type":"polygon","points":[[35,35],[50,35],[50,50],[35,50]],"fill":"blue","color":"blue"}]},{"id":"result","target":"explanation","description":"Обе половины достроенного узора относительно вертикальной линии.","shapes":[{"id":"mirror","type":"line","from":[50,10],"to":[50,90],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"mirror-name","type":"label","at":[56,92],"text":"l"},{"id":"u1","type":"polygon","points":[[35,50],[50,50],[50,65],[35,65]],"fill":"blue","color":"blue"},{"id":"u2","type":"polygon","points":[[20,50],[35,50],[35,65],[20,65]],"fill":"blue","color":"blue"},{"id":"l1","type":"polygon","points":[[35,35],[50,35],[50,50],[35,50]],"fill":"blue","color":"blue"},{"id":"u1r","type":"reflect","source":"u1","axis":[[50,0],[50,100]]},{"id":"u2r","type":"reflect","source":"u2","axis":[[50,0],[50,100]]},{"id":"l1r","type":"reflect","source":"l1","axis":[[50,0],[50,100]]}]}]

## sym-axis-count | 2
### Skill
rectangle-axes | Определять число осей симметрии неквадратного прямоугольника
### Question
У бумажного прямоугольника длина больше ширины. Сколько прямых сгиба дают полное совпадение двух его половин?
### Options
d | 0
a | 1
c | 2
b | 4
### Answer
c
### Hint
Проверьте сгибы через середины сторон и через противоположные углы.
### Theory
mirror
### Explanation
Сгиб вдоль середины длины совмещает левую и правую части, вдоль середины ширины — верхнюю и нижнюю. Диагонали не совмещают разные по длине стороны. Оси симметрии две.
### Errors
a | Ось есть в обоих направлениях через середины сторон.
b | Четыре оси есть у квадрата; длина и ширина здесь различны.
d | Сгибы через середины противоположных сторон дают совпадение.
### Figures
[{"id":"view","target":"question","description":"Прямоугольник без меток, ширина больше высоты.","shapes":[{"id":"rect","type":"polygon","points":[[15,30],[85,30],[85,70],[15,70]]}]}]

## sym-false-axis | 2
### Skill
reflection-axis | Проверять совпадение фигуры при сгибании относительно предложенной прямой
### Question
На рисунке у прямоугольника ширина 6 клеток, высота 3 клетки. Пунктир соединяет два противоположных угла. Лена считает пунктир осью симметрии. Как проверить её вывод?
### Options
a | Согнуть по пунктиру: соседние стороны разной длины не совпадут
b | Признать осью любую линию через два угла
c | Сосчитать четыре угла: этого достаточно для оси
d | Проверить только неподвижность точек на пунктире
### Answer
a
### Hint
При оси должны совпасть все части фигуры, а не только сама линия.
### Theory
mirror
### Explanation
Диагональ разделяет прямоугольник на равные треугольники, но отражение по диагонали пыталось бы совместить сторону 6 со стороной 3. Они не совпадут. Пунктир не является осью симметрии.
### Errors
b | Диагональ не любой фигуры является осью.
c | Количество углов само по себе не проверяет совмещение.
d | Любое отражение оставляет свою ось неподвижной; это не проверка всей фигуры.
### Figures
[{"id":"diagonal","target":"question","description":"Прямоугольник со сторонами 6 и 3 клетки; пунктир идёт по диагонали.","shapes":[{"id":"rect","type":"polygon","color":"ink","dashed":false,"strokeWidth":2.5,"fill":"none","points":[[15,30],[85,30],[85,65],[15,65]]},{"id":"diagonal","type":"line","color":"red","dashed":true,"strokeWidth":2.5,"from":[15,30],"to":[85,65]},{"id":"width","type":"label","color":"ink","at":[50,22],"text":"6"},{"id":"height","type":"label","color":"ink","at":[8,47],"text":"3"}]}]

## sym-grid-match | 2
### Skill
reflected-pattern | Восстанавливать клеточный узор при отражении относительно прямой
### Question
Слева от вертикального зеркала стоят три одинаковые клетки: две одна над другой, а третья примыкает слева к нижней. Как расположена отражённая фигура справа?
### Options
a | Две клетки одна над другой, третья слева от нижней
b | Две клетки одна над другой, третья справа от верхней
c | Две клетки одна над другой, третья справа от нижней
d | Три клетки стоят в один вертикальный столбик
### Answer
c
### Hint
Проследите отдельно высоту выступа и его сторону.
### Theory
mirror
### Explanation
Нижний выступ остаётся на нижнем уровне, но переходит с левой стороны вертикальной пары на правую. Отражение — две клетки одна над другой и третья справа от нижней.
### Errors
a | Так выглядит перенос исходной фигуры, без смены стороны выступа.
b | Верх и низ не меняются местами при вертикальном отражении.
d | Прямой столбик меняет соседство и форму исходных клеток.
### Figures
[{"id":"view","target":"question","description":"Три клетки слева от вертикального зеркала: столбик из двух и клетка слева от нижней.","shapes":[{"id":"mirror","type":"line","from":[50,10],"to":[50,90],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"mirror-name","type":"label","at":[56,92],"text":"l"},{"id":"a","type":"polygon","points":[[30,50],[45,50],[45,65],[30,65]],"fill":"blue","color":"blue"},{"id":"b","type":"polygon","points":[[30,35],[45,35],[45,50],[30,50]],"fill":"blue","color":"blue"},{"id":"c","type":"polygon","points":[[15,35],[30,35],[30,50],[15,50]],"fill":"blue","color":"blue"}]},{"id":"result","target":"explanation","description":"Исходный клеточный уголок и его отражение, у которого нижняя клетка выступает вправо.","shapes":[{"id":"mirror","type":"line","from":[50,10],"to":[50,90],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"mirror-name","type":"label","at":[56,92],"text":"l"},{"id":"a","type":"polygon","points":[[30,50],[45,50],[45,65],[30,65]],"fill":"blue","color":"blue"},{"id":"b","type":"polygon","points":[[30,35],[45,35],[45,50],[30,50]],"fill":"blue","color":"blue"},{"id":"c","type":"polygon","points":[[15,35],[30,35],[30,50],[15,50]],"fill":"blue","color":"blue"},{"id":"ar","type":"reflect","source":"a","axis":[[50,0],[50,100]]},{"id":"br","type":"reflect","source":"b","axis":[[50,0],[50,100]]},{"id":"cr","type":"reflect","source":"c","axis":[[50,0],[50,100]]}]}]

## sym-cut-hole | 2
### Skill
folded-holes | Определять число отверстий после разворачивания дважды сложенного листа
### Question
Лист сложили пополам слева направо, а потом ещё пополам сверху вниз. В получившихся слоях прокололи одно маленькое отверстие, не попав ни на один сгиб и не коснувшись края. Сколько отверстий будет на полностью развёрнутом листе?
### Options
a | 1
b | 2
c | 3
d | 4
### Answer
d
### Hint
Сколько отдельных слоёв бумаги прокалывает игла и могут ли отверстия совпасть на сгибе?
### Theory
folds, mirror
### Explanation
После двух сгибов игла проходит четыре слоя. Условие исключает совпадение отверстий на линиях сгиба. После разворачивания получится четыре отверстия.
### Errors
a | Одно место прокола на сложенном листе проходит несколько слоёв.
b | Два отверстия получились бы после одного сгиба в два слоя.
c | Все четыре слоя проколоты; ни один из четырёх следов не совпадает с другим.
### Figures
[{"id":"view","target":"question","description":"Схема сложенного вчетверо листа: левый и верхний края отмечены как сгибы, прокол внутри вдали от них.","shapes":[{"id":"folded","type":"polygon","points":[[35,20],[80,20],[80,65],[35,65]]},{"id":"fold-v","type":"line","from":[35,20],"to":[35,65],"dashed":true,"strokeWidth":2.5,"color":"red"},{"id":"fold-h","type":"line","from":[35,65],"to":[80,65],"dashed":true,"strokeWidth":2.5,"color":"red"},{"id":"hole","type":"circle","center":[62,38],"radius":2},{"id":"f1","type":"label","at":[22,43],"text":"сгиб"},{"id":"f2","type":"label","at":[57,79],"text":"сгиб"}]},{"id":"result","target":"explanation","description":"Развёрнутый лист и четыре отверстия, полученные двумя отражениями.","shapes":[{"id":"paper","type":"polygon","points":[[10,10],[90,10],[90,90],[10,90]]},{"id":"v","type":"line","from":[50,10],"to":[50,90],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"h","type":"line","from":[10,50],"to":[90,50],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"hole","type":"circle","center":[72,32],"radius":2},{"id":"r1","type":"reflect","source":"hole","axis":[[50,0],[50,100]]},{"id":"r2","type":"reflect","source":"hole","axis":[[0,50],[100,50]]},{"id":"r3","type":"reflect","source":"r1","axis":[[0,50],[100,50]]}]}]

## sym-pair-test | 2
### Skill
check-reflected-pair | Проверять зеркальную пару по положению обеих точек
### Question
На рисунке линия l горизонтальная, все клетки одинаковые. Какая пара точек симметрична относительно l?
### Options
a | A и B
b | A и C
c | A и D
d | B и C
### Answer
c
### Hint
Проверьте и расстояние до линии, и расположение точек вдоль неё.
### Theory
mirror
### Explanation
У A и D одинаковое положение по горизонтали; они на две клетки выше и ниже линии. B тоже снизу, но сдвинута вправо. C стоит под A, но лишь в одной клетке от линии. Зеркальную пару образуют A и D.
### Errors
a | Точка B сдвинута вдоль линии относительно A: при сгибе точки не совпадут.
b | C лежит в том же столбце, но расстояния A и C до линии различны.
d | B и C находятся по одну сторону линии и при отражении не переходят друг в друга.
### Figures
[{"id":"view","target":"question","description":"Сетка и горизонтальная l. A на две клетки выше l; D на две клетки ниже l в том же столбце; C на одну клетку ниже l в том же столбце; B ниже l и правее A.","shapes":[{"id":"gx-10","type":"line","from":[10,10],"to":[10,90],"color":"muted","strokeWidth":1},{"id":"gy-10","type":"line","from":[10,10],"to":[90,10],"color":"muted","strokeWidth":1},{"id":"gx-30","type":"line","from":[30,10],"to":[30,90],"color":"muted","strokeWidth":1},{"id":"gy-30","type":"line","from":[10,30],"to":[90,30],"color":"muted","strokeWidth":1},{"id":"gx-50","type":"line","from":[50,10],"to":[50,90],"color":"muted","strokeWidth":1},{"id":"gy-50","type":"line","from":[10,50],"to":[90,50],"color":"muted","strokeWidth":1},{"id":"gx-70","type":"line","from":[70,10],"to":[70,90],"color":"muted","strokeWidth":1},{"id":"gy-70","type":"line","from":[10,70],"to":[90,70],"color":"muted","strokeWidth":1},{"id":"gx-90","type":"line","from":[90,10],"to":[90,90],"color":"muted","strokeWidth":1},{"id":"gy-90","type":"line","from":[10,90],"to":[90,90],"color":"muted","strokeWidth":1},{"id":"l","type":"line","from":[10,50],"to":[90,50],"dashed":true,"strokeWidth":2.5,"color":"red"},{"id":"a","type":"point","at":[30,90]},{"id":"a-name","type":"label","at":[30,95],"text":"A"},{"id":"d","type":"point","at":[30,10]},{"id":"dn","type":"label","at":[22,10],"text":"D"},{"id":"c","type":"point","at":[30,30]},{"id":"cn","type":"label","at":[22,30],"text":"C"},{"id":"b","type":"point","at":[70,10]},{"id":"bn","type":"label","at":[78,10],"text":"B"},{"id":"ln","type":"label","at":[92,55],"text":"l"}]}]

## sym-segment-hinge | 2
### Skill
reflect-segment | Отражать отрезок, проверяя образы обоих концов
### Question
Конец A отрезка лежит на зеркале l, конец B — слева от него. Как будет расположен отражённый отрезок?
### Options
a | Из A к точке справа от l на той же высоте и том же расстоянии, что B
b | Из новой точки справа от A к исходной B
c | Из A к точке справа от l, но выше B
d | Весь отрезок ляжет на l
### Answer
a
### Hint
Найдите отдельно новое место каждого конца.
### Theory
mirror
### Explanation
A находится на зеркале и остаётся на месте. B переходит вправо на такое же расстояние и сохраняет высоту. Соединив A с новым местом B, получаем отражённый отрезок.
### Errors
b | Точка A на оси не переходит вправо, а B вне оси должна сменить сторону.
c | При вертикальном отражении высота B не меняется.
d | Только A лежит на оси; отражение не уменьшает расстояние B до неё до нуля.
### Figures
[{"id":"view","target":"question","description":"Отрезок AB: A на вертикальной l, B слева и ниже.","shapes":[{"id":"mirror","type":"line","from":[50,10],"to":[50,90],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"mirror-name","type":"label","at":[56,92],"text":"l"},{"id":"ab","type":"line","from":[50,75],"to":[20,25]},{"id":"a","type":"point","at":[50,75]},{"id":"a-name","type":"label","at":[61,75],"text":"A"},{"id":"b","type":"point","at":[20,25]},{"id":"b-name","type":"label","at":[20,34],"text":"B"}]},{"id":"result","target":"explanation","description":"A остаётся на l, конец B отражён вправо.","shapes":[{"id":"mirror","type":"line","from":[50,10],"to":[50,90],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"mirror-name","type":"label","at":[56,92],"text":"l"},{"id":"ab","type":"line","from":[50,75],"to":[20,25]},{"id":"image","type":"reflect","source":"ab","axis":[[50,0],[50,100]]},{"id":"a","type":"point","at":[50,75]}]}]

## sym-segment-cross | 3
### Skill
reflect-segment | Отражать отрезок, проверяя образы обоих концов
### Question
Отрезок AB пересекает вертикальное зеркало l. A на одну клетку правее l и на две выше середины сетки; B на три клетки левее l и на две ниже середины сетки. Где будут концы отражённого отрезка?
### Options
a | A: одна клетка слева и две ниже; B: три справа и две выше
b | A: одна слева и две выше; B: три справа и две ниже
c | A: три справа и две ниже; B: одна слева и две выше
d | A и B останутся на местах, ведь отрезок пересекает зеркало
### Answer
b
### Hint
Пересечение отрезка с зеркалом не делает неподвижными оба его конца.
### Theory
mirror
### Explanation
При вертикальном отражении меняются стороны от зеркала, но не высоты и не расстояния до него. Образ A находится на одну клетку слева и две выше середины; образ B — на три клетки справа и две ниже.
### Errors
a | Здесь дополнительно поменялись верх и низ, чего вертикальное зеркало не делает.
c | Здесь новые места концов перепутаны: отражение каждой точки нужно проследить отдельно.
d | Неподвижна лишь точка пересечения с зеркалом. Концы A и B вне зеркала должны переместиться.
### Figures
[{"id":"view","target":"question","description":"Сетка с отрезком AB через вертикальную l; A справа вверху, B слева внизу.","shapes":[{"id":"gx-10","type":"line","from":[10,10],"to":[10,90],"color":"muted","strokeWidth":1},{"id":"gy-10","type":"line","from":[10,10],"to":[90,10],"color":"muted","strokeWidth":1},{"id":"gx-20","type":"line","from":[20,10],"to":[20,90],"color":"muted","strokeWidth":1},{"id":"gy-20","type":"line","from":[10,20],"to":[90,20],"color":"muted","strokeWidth":1},{"id":"gx-30","type":"line","from":[30,10],"to":[30,90],"color":"muted","strokeWidth":1},{"id":"gy-30","type":"line","from":[10,30],"to":[90,30],"color":"muted","strokeWidth":1},{"id":"gx-40","type":"line","from":[40,10],"to":[40,90],"color":"muted","strokeWidth":1},{"id":"gy-40","type":"line","from":[10,40],"to":[90,40],"color":"muted","strokeWidth":1},{"id":"gx-50","type":"line","from":[50,10],"to":[50,90],"color":"muted","strokeWidth":1},{"id":"gy-50","type":"line","from":[10,50],"to":[90,50],"color":"muted","strokeWidth":1},{"id":"gx-60","type":"line","from":[60,10],"to":[60,90],"color":"muted","strokeWidth":1},{"id":"gy-60","type":"line","from":[10,60],"to":[90,60],"color":"muted","strokeWidth":1},{"id":"gx-70","type":"line","from":[70,10],"to":[70,90],"color":"muted","strokeWidth":1},{"id":"gy-70","type":"line","from":[10,70],"to":[90,70],"color":"muted","strokeWidth":1},{"id":"gx-80","type":"line","from":[80,10],"to":[80,90],"color":"muted","strokeWidth":1},{"id":"gy-80","type":"line","from":[10,80],"to":[90,80],"color":"muted","strokeWidth":1},{"id":"gx-90","type":"line","from":[90,10],"to":[90,90],"color":"muted","strokeWidth":1},{"id":"gy-90","type":"line","from":[10,90],"to":[90,90],"color":"muted","strokeWidth":1},{"id":"mirror","type":"line","from":[50,10],"to":[50,90],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"mirror-name","type":"label","at":[56,92],"text":"l"},{"id":"ab","type":"line","from":[60,70],"to":[20,30]},{"id":"a","type":"point","at":[60,70]},{"id":"a-name","type":"label","at":[60,79],"text":"A"},{"id":"b","type":"point","at":[20,30]},{"id":"b-name","type":"label","at":[20,39],"text":"B"}]},{"id":"result","target":"explanation","description":"Исходный отрезок и его отражение; пересечение с осью общее.","shapes":[{"id":"gx-10","type":"line","from":[10,10],"to":[10,90],"color":"muted","strokeWidth":1},{"id":"gy-10","type":"line","from":[10,10],"to":[90,10],"color":"muted","strokeWidth":1},{"id":"gx-20","type":"line","from":[20,10],"to":[20,90],"color":"muted","strokeWidth":1},{"id":"gy-20","type":"line","from":[10,20],"to":[90,20],"color":"muted","strokeWidth":1},{"id":"gx-30","type":"line","from":[30,10],"to":[30,90],"color":"muted","strokeWidth":1},{"id":"gy-30","type":"line","from":[10,30],"to":[90,30],"color":"muted","strokeWidth":1},{"id":"gx-40","type":"line","from":[40,10],"to":[40,90],"color":"muted","strokeWidth":1},{"id":"gy-40","type":"line","from":[10,40],"to":[90,40],"color":"muted","strokeWidth":1},{"id":"gx-50","type":"line","from":[50,10],"to":[50,90],"color":"muted","strokeWidth":1},{"id":"gy-50","type":"line","from":[10,50],"to":[90,50],"color":"muted","strokeWidth":1},{"id":"gx-60","type":"line","from":[60,10],"to":[60,90],"color":"muted","strokeWidth":1},{"id":"gy-60","type":"line","from":[10,60],"to":[90,60],"color":"muted","strokeWidth":1},{"id":"gx-70","type":"line","from":[70,10],"to":[70,90],"color":"muted","strokeWidth":1},{"id":"gy-70","type":"line","from":[10,70],"to":[90,70],"color":"muted","strokeWidth":1},{"id":"gx-80","type":"line","from":[80,10],"to":[80,90],"color":"muted","strokeWidth":1},{"id":"gy-80","type":"line","from":[10,80],"to":[90,80],"color":"muted","strokeWidth":1},{"id":"gx-90","type":"line","from":[90,10],"to":[90,90],"color":"muted","strokeWidth":1},{"id":"gy-90","type":"line","from":[10,90],"to":[90,90],"color":"muted","strokeWidth":1},{"id":"mirror","type":"line","from":[50,10],"to":[50,90],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"mirror-name","type":"label","at":[56,92],"text":"l"},{"id":"ab","type":"line","from":[60,70],"to":[20,30]},{"id":"image","type":"reflect","source":"ab","axis":[[50,0],[50,100]]}]}]

## sym-side-square | 2
### Skill
reflect-shared-side | Определять общую часть фигуры и её отражения в стороне
### Question
Квадрат ABCD отразили относительно его стороны CD. Какая часть исходного квадрата совпадёт с отражённым квадратом? Квадраты считаем вместе с внутренней областью.
### Options
a | Весь квадрат
b | Только вершина C
c | Только сторона CD
d | Только сторона AB
### Answer
c
### Hint
Посмотрите, какие точки стоят на зеркале, а какие должны перейти на другую сторону.
### Theory
mirror
### Explanation
C и D лежат на зеркале, как и все точки стороны CD. Остальные точки квадрата переходят на другую сторону линии и не остаются внутри исходного квадрата. Общая часть — ровно сторона CD.
### Errors
a | Зеркало лежит на границе квадрата, поэтому отражённая внутренняя область находится с другой стороны.
b | На зеркале остаётся не только C: вся сторона CD неподвижна.
d | AB не лежит на зеркале и переходит на другую сторону CD.
### Figures
[{"id":"view","target":"question","description":"Квадрат ABCD слева от вертикальной линии через сторону CD.","shapes":[{"id":"sq","type":"polygon","points":[[20,25],[20,65],[60,65],[60,25]]},{"id":"l","type":"line","from":[60,12],"to":[60,82],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"a","type":"label","at":[12,25],"text":"A"},{"id":"b","type":"label","at":[12,65],"text":"B"},{"id":"c","type":"label","at":[68,65],"text":"C"},{"id":"d","type":"label","at":[68,25],"text":"D"}]},{"id":"result","target":"explanation","description":"Два квадрата по разные стороны общей стороны CD.","shapes":[{"id":"sq","type":"polygon","points":[[20,25],[20,65],[60,65],[60,25]]},{"id":"image","type":"reflect","source":"sq","axis":[[60,0],[60,100]]},{"id":"cd","type":"line","from":[60,25],"to":[60,65],"strokeWidth":2.5}]}]

## sym-circle-image | 2
### Skill
reflect-circle | Определять центр и размер отражённой окружности
### Question
Центр окружности A находится на две клетки левее вертикального зеркала l. Радиус — одна клетка. Какую окружность получим при отражении?
### Options
a | Центр на одну клетку справа, радиус две клетки
b | Центр на две клетки справа, радиус две клетки
c | Центр на две клетки слева, радиус одна клетка
d | Центр на две клетки справа, радиус одна клетка
### Answer
d
### Hint
Проследите центр и отдельно проверьте, меняет ли зеркало размер.
### Theory
mirror
### Explanation
Центр перейдёт на две клетки вправо от зеркала на прежней высоте. Расстояния при отражении сохраняются, поэтому радиус останется одной клеткой. Получится окружность с центром на две клетки справа и радиусом одна клетка.
### Errors
a | Расстояние центра до зеркала и радиус не меняются местами.
b | Отражение не увеличивает радиус: размер окружности сохраняется.
c | Это исходная окружность. Её центр вне зеркала должен сменить сторону.
### Figures
[{"id":"view","target":"question","description":"Сетка и окружность радиуса одна клетка с центром A в двух клетках слева от l.","shapes":[{"id":"gx-10","type":"line","from":[10,10],"to":[10,90],"color":"muted","strokeWidth":1},{"id":"gy-10","type":"line","from":[10,10],"to":[90,10],"color":"muted","strokeWidth":1},{"id":"gx-20","type":"line","from":[20,10],"to":[20,90],"color":"muted","strokeWidth":1},{"id":"gy-20","type":"line","from":[10,20],"to":[90,20],"color":"muted","strokeWidth":1},{"id":"gx-30","type":"line","from":[30,10],"to":[30,90],"color":"muted","strokeWidth":1},{"id":"gy-30","type":"line","from":[10,30],"to":[90,30],"color":"muted","strokeWidth":1},{"id":"gx-40","type":"line","from":[40,10],"to":[40,90],"color":"muted","strokeWidth":1},{"id":"gy-40","type":"line","from":[10,40],"to":[90,40],"color":"muted","strokeWidth":1},{"id":"gx-50","type":"line","from":[50,10],"to":[50,90],"color":"muted","strokeWidth":1},{"id":"gy-50","type":"line","from":[10,50],"to":[90,50],"color":"muted","strokeWidth":1},{"id":"gx-60","type":"line","from":[60,10],"to":[60,90],"color":"muted","strokeWidth":1},{"id":"gy-60","type":"line","from":[10,60],"to":[90,60],"color":"muted","strokeWidth":1},{"id":"gx-70","type":"line","from":[70,10],"to":[70,90],"color":"muted","strokeWidth":1},{"id":"gy-70","type":"line","from":[10,70],"to":[90,70],"color":"muted","strokeWidth":1},{"id":"gx-80","type":"line","from":[80,10],"to":[80,90],"color":"muted","strokeWidth":1},{"id":"gy-80","type":"line","from":[10,80],"to":[90,80],"color":"muted","strokeWidth":1},{"id":"gx-90","type":"line","from":[90,10],"to":[90,90],"color":"muted","strokeWidth":1},{"id":"gy-90","type":"line","from":[10,90],"to":[90,90],"color":"muted","strokeWidth":1},{"id":"mirror","type":"line","from":[50,10],"to":[50,90],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"mirror-name","type":"label","at":[56,92],"text":"l"},{"id":"c","type":"circle","center":[30,50],"radius":10},{"id":"a","type":"point","at":[30,50]},{"id":"an","type":"label","at":[30,69],"text":"A"}]},{"id":"result","target":"explanation","description":"Исходная окружность и её равный по размеру зеркальный образ.","shapes":[{"id":"gx-10","type":"line","from":[10,10],"to":[10,90],"color":"muted","strokeWidth":1},{"id":"gy-10","type":"line","from":[10,10],"to":[90,10],"color":"muted","strokeWidth":1},{"id":"gx-20","type":"line","from":[20,10],"to":[20,90],"color":"muted","strokeWidth":1},{"id":"gy-20","type":"line","from":[10,20],"to":[90,20],"color":"muted","strokeWidth":1},{"id":"gx-30","type":"line","from":[30,10],"to":[30,90],"color":"muted","strokeWidth":1},{"id":"gy-30","type":"line","from":[10,30],"to":[90,30],"color":"muted","strokeWidth":1},{"id":"gx-40","type":"line","from":[40,10],"to":[40,90],"color":"muted","strokeWidth":1},{"id":"gy-40","type":"line","from":[10,40],"to":[90,40],"color":"muted","strokeWidth":1},{"id":"gx-50","type":"line","from":[50,10],"to":[50,90],"color":"muted","strokeWidth":1},{"id":"gy-50","type":"line","from":[10,50],"to":[90,50],"color":"muted","strokeWidth":1},{"id":"gx-60","type":"line","from":[60,10],"to":[60,90],"color":"muted","strokeWidth":1},{"id":"gy-60","type":"line","from":[10,60],"to":[90,60],"color":"muted","strokeWidth":1},{"id":"gx-70","type":"line","from":[70,10],"to":[70,90],"color":"muted","strokeWidth":1},{"id":"gy-70","type":"line","from":[10,70],"to":[90,70],"color":"muted","strokeWidth":1},{"id":"gx-80","type":"line","from":[80,10],"to":[80,90],"color":"muted","strokeWidth":1},{"id":"gy-80","type":"line","from":[10,80],"to":[90,80],"color":"muted","strokeWidth":1},{"id":"gx-90","type":"line","from":[90,10],"to":[90,90],"color":"muted","strokeWidth":1},{"id":"gy-90","type":"line","from":[10,90],"to":[90,90],"color":"muted","strokeWidth":1},{"id":"mirror","type":"line","from":[50,10],"to":[50,90],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"mirror-name","type":"label","at":[56,92],"text":"l"},{"id":"c","type":"circle","center":[30,50],"radius":10},{"id":"image","type":"reflect","source":"c","axis":[[50,0],[50,100]]}]}]

## sym-tilted-pair | 3
### Skill
check-reflection-method | Проверять способ построения отражения относительно наклонной прямой
### Question
Зеркало l наклонное. Дети отметили точку O на l и хотят построить отражение A. Какой способ обязательно даст верный результат?
### Options
a | Провести из A горизонталь до l и продолжить её за l на ту же длину
b | Провести из A перпендикуляр к l, затем от точки пересечения отложить за l такой же отрезок
c | Выбрать любую O на l и продолжить AO за O на длину AO
d | Провести из A вертикаль до l и продолжить её за l на ту же длину
### Answer
b
### Hint
Угол между соединяющим отрезком и зеркалом так же важен, как равенство двух его частей.
### Theory
mirror
### Explanation
Нужно провести перпендикуляр — линию, встречающую зеркало под прямым углом. Точка её пересечения с l должна делить соединение исходной точки и образа пополам. Горизонталь, вертикаль или произвольная линия AO не гарантируют прямого угла. Верен способ с перпендикуляром и равными отрезками по разные стороны l.
### Errors
a | Горизонталь подходит лишь для вертикального зеркала; для наклонного она обычно не перпендикулярна ему.
c | Равенство AO и продолжения не заменяет прямого угла. Произвольно выбранная O может не быть основанием перпендикуляра.
d | Вертикаль подходит лишь для горизонтального зеркала; наклонная линия требует иной перпендикуляр.
### Figures
[{"id":"view","target":"question","description":"Наклонная линия l и точка A вне неё; O отмечена на l, соединение с A не построено.","shapes":[{"id":"l","type":"line","from":[15,25],"to":[85,75],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"a","type":"point","at":[25,75]},{"id":"a-name","type":"label","at":[25,84],"text":"A"},{"id":"o","type":"point","at":[50,50]},{"id":"on","type":"label","at":[58,43],"text":"O"},{"id":"ln","type":"label","at":[90,78],"text":"l"}]}]

## sym-hidden-axis | 4
### Skill
recover-mirror | Восстанавливать зеркало по заданной паре и применять к другой точке
### Question
Лист в клетку согнули по неизвестной прямой. Точка A точно попала на B. A находится на две клетки левее O, B — на две клетки выше O. На рисунке есть ещё точка C: на две клетки левее и на две ниже O. Где окажется C при том же сгибе?
### Options
a | На две клетки правее и на две ниже O
b | На две клетки левее и на две выше O
c | На две клетки правее и на две выше O
d | В точке O
### Answer
c
### Hint
Сначала найдите сгиб, который совмещает A с B. Он должен делить соединение A и B пополам под прямым углом.
### Theory
mirror
### Explanation
Чтобы A слева от O попала на B сверху от O, сгиб должен идти через O из левого верхнего угла в правый нижний. При таком сгибе нижнее левое место C переходит в верхнее правое. Образ C находится на две клетки правее и на две выше O.
### Errors
a | Это отражение в вертикальной линии, но такая линия перенесла бы A вправо, а не в B.
b | Это отражение в горизонтальной линии, но она оставила бы A на месте.
d | Отражение сохраняет расстояние до сгиба; C вне сгиба не может попасть в его точку O.
### Figures
[{"id":"view","target":"question","description":"Клетчатое поле: O в середине, A на две клетки слева, B на две сверху, C на две слева и две снизу. Сгиб не показан.","shapes":[{"id":"gx-10","type":"line","from":[10,10],"to":[10,90],"color":"muted","strokeWidth":1},{"id":"gy-10","type":"line","from":[10,10],"to":[90,10],"color":"muted","strokeWidth":1},{"id":"gx-30","type":"line","from":[30,10],"to":[30,90],"color":"muted","strokeWidth":1},{"id":"gy-30","type":"line","from":[10,30],"to":[90,30],"color":"muted","strokeWidth":1},{"id":"gx-50","type":"line","from":[50,10],"to":[50,90],"color":"muted","strokeWidth":1},{"id":"gy-50","type":"line","from":[10,50],"to":[90,50],"color":"muted","strokeWidth":1},{"id":"gx-70","type":"line","from":[70,10],"to":[70,90],"color":"muted","strokeWidth":1},{"id":"gy-70","type":"line","from":[10,70],"to":[90,70],"color":"muted","strokeWidth":1},{"id":"gx-90","type":"line","from":[90,10],"to":[90,90],"color":"muted","strokeWidth":1},{"id":"gy-90","type":"line","from":[10,90],"to":[90,90],"color":"muted","strokeWidth":1},{"id":"o","type":"point","at":[50,50]},{"id":"o-name","type":"label","at":[50,59],"text":"O"},{"id":"a","type":"point","at":[10,50]},{"id":"a-name","type":"label","at":[10,59],"text":"A"},{"id":"b","type":"point","at":[50,90]},{"id":"b-name","type":"label","at":[50,95],"text":"B"},{"id":"c","type":"point","at":[10,10]},{"id":"cn","type":"label","at":[20,10],"text":"C"}]},{"id":"result","target":"explanation","description":"Восстановленный наклонный сгиб и точки C и её отражения.","shapes":[{"id":"gx-10","type":"line","from":[10,10],"to":[10,90],"color":"muted","strokeWidth":1},{"id":"gy-10","type":"line","from":[10,10],"to":[90,10],"color":"muted","strokeWidth":1},{"id":"gx-30","type":"line","from":[30,10],"to":[30,90],"color":"muted","strokeWidth":1},{"id":"gy-30","type":"line","from":[10,30],"to":[90,30],"color":"muted","strokeWidth":1},{"id":"gx-50","type":"line","from":[50,10],"to":[50,90],"color":"muted","strokeWidth":1},{"id":"gy-50","type":"line","from":[10,50],"to":[90,50],"color":"muted","strokeWidth":1},{"id":"gx-70","type":"line","from":[70,10],"to":[70,90],"color":"muted","strokeWidth":1},{"id":"gy-70","type":"line","from":[10,70],"to":[90,70],"color":"muted","strokeWidth":1},{"id":"gx-90","type":"line","from":[90,10],"to":[90,90],"color":"muted","strokeWidth":1},{"id":"gy-90","type":"line","from":[10,90],"to":[90,90],"color":"muted","strokeWidth":1},{"id":"fold","type":"line","from":[10,90],"to":[90,10],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"c","type":"point","at":[10,10]},{"id":"image","type":"reflect","source":"c","axis":[[0,100],[100,0]]},{"id":"o","type":"point","at":[50,50]}]}]

## sym-one-axis-repair | 4
### Skill
minimal-axis-repair | Выбирать минимальное исправление узора при требовании ровно одной оси
### Question
В квадрате 4 × 4 клетки закрашены клетки, показанные на рисунке. Можно закрасить ровно одну пустую клетку. Узор должен иметь ровно одну ось симметрии из четырёх линий квадрата: вертикальную, горизонтальную и две диагонали. Какую клетку закрасить? Ряды считают сверху вниз, столбцы слева направо; контур квадрата учитывается.
### Options
a | Ряд 1, столбец 2
b | Ряд 3, столбец 2
c | Ряд 3, столбец 3
d | Ряд 1, столбец 4
### Answer
b
### Hint
Проверьте, какая симметрия уже есть. Затем проверьте, как новая клетка меняет число осей.
### Theory
mirror, minimal-completion
### Explanation
Исходные клетки в рядах сверху вниз: (4,1), (3,1), (4,2), (1,3), (2,4). Они совпадают при отражении в диагонали из левого нижнего угла в правый верхний. Клетка «ряд 3, столбец 2» лежит на этой диагонали и сохраняет её, не создавая других осей. Клетки «ряд 1, столбец 2» и «ряд 3, столбец 3» оставляют непарные клетки и не дают ни одной из четырёх осей. Если добавить верхнюю правую угловую клетку, появится ещё и вторая диагональная ось — получится две, а нужна ровно одна. Подходит клетка: ряд 3, столбец 2.
### Errors
a | После этого добавления у узора нет ни одной из четырёх осей: новой клетке не хватает зеркальных пар.
c | Эта клетка не лежит на существующей оси и не восполняет все пары для другой; подходящих осей не остаётся.
d | Этот вариант сохраняет прежнюю диагональ и создаёт вторую. Две оси не удовлетворяют требованию ровно одной.
### Figures
[{"id":"view","target":"question","description":"Поле 4 на 4. Закрашены: ряд 1 столбец 3; ряд 2 столбец 4; ряд 3 столбец 1; ряд 4 столбцы 1 и 2. Ряды сверху вниз, столбцы слева направо.","shapes":[{"id":"x0","type":"line","from":[20,20],"to":[20,80],"color":"muted"},{"id":"y0","type":"line","from":[20,20],"to":[80,20],"color":"muted"},{"id":"x1","type":"line","from":[35,20],"to":[35,80],"color":"muted"},{"id":"y1","type":"line","from":[20,35],"to":[80,35],"color":"muted"},{"id":"x2","type":"line","from":[50,20],"to":[50,80],"color":"muted"},{"id":"y2","type":"line","from":[20,50],"to":[80,50],"color":"muted"},{"id":"x3","type":"line","from":[65,20],"to":[65,80],"color":"muted"},{"id":"y3","type":"line","from":[20,65],"to":[80,65],"color":"muted"},{"id":"x4","type":"line","from":[80,20],"to":[80,80],"color":"muted"},{"id":"y4","type":"line","from":[20,80],"to":[80,80],"color":"muted"},{"id":"c0","type":"polygon","points":[[20,20],[35,20],[35,35],[20,35]],"fill":"blue","color":"blue"},{"id":"c1","type":"polygon","points":[[20,35],[35,35],[35,50],[20,50]],"fill":"blue","color":"blue"},{"id":"c2","type":"polygon","points":[[35,20],[50,20],[50,35],[35,35]],"fill":"blue","color":"blue"},{"id":"c3","type":"polygon","points":[[50,65],[65,65],[65,80],[50,80]],"fill":"blue","color":"blue"},{"id":"c4","type":"polygon","points":[[65,50],[80,50],[80,65],[65,65]],"fill":"blue","color":"blue"},{"id":"rn1","type":"label","at":[10,72.5],"text":"1"},{"id":"cn1","type":"label","at":[27.5,90],"text":"1"},{"id":"rn2","type":"label","at":[10,57.5],"text":"2"},{"id":"cn2","type":"label","at":[42.5,90],"text":"2"},{"id":"rn3","type":"label","at":[10,42.5],"text":"3"},{"id":"cn3","type":"label","at":[57.5,90],"text":"3"},{"id":"rn4","type":"label","at":[10,27.5],"text":"4"},{"id":"cn4","type":"label","at":[72.5,90],"text":"4"}]}]

## sym-circle-axes | 2
### Skill
circle-axes | Определять оси симметрии окружности по её центру
### Question
На рисунке окружность без рисунков и меток на контуре; O обозначает её центр и тоже учитывается при совмещении. Какие прямые являются осями симметрии этой фигуры?
### Options
a | Любая прямая через O
b | Только вертикальная прямая через O
c | Любая прямая, касающаяся окружности снаружи
d | Любая прямая, пересекающая окружность в двух точках
### Answer
a
### Hint
При сгибе центр должен совместиться с собой. Подумайте, имеет ли значение наклон сгиба через центр.
### Theory
mirror
### Explanation
Если сгиб проходит через O, центр остаётся на месте, а расстояния от него до круглого контура сохраняются. Круглый контур при любом наклоне такого сгиба совпадает с собой. Прямая вне O перенесла бы центр в другую точку и не подошла бы. Оси — все прямые через O.
### Errors
b | Вертикальная прямая подходит, но не только она: горизонтальная и наклонные через центр тоже совмещают окружность с собой.
c | Линия, касающаяся окружности снаружи, не проходит через центр. Отражение перенесло бы окружность за эту линию, а не совместило с исходной.
d | Не всякая прямая, пересекающая окружность в двух точках, проходит через центр. Если она проходит мимо O, отражение переносит центр и окружность не совпадает с собой.
### Figures
[{"id":"circle","target":"question","description":"Окружность без меток на контуре; O отмечает её центр.","shapes":[{"id":"outline","type":"circle","center":[50,50],"radius":30},{"id":"o","type":"point","at":[50,50]},{"id":"on","type":"label","at":[60,50],"text":"O"}]}]

## sym-forced-fourth-axis | 5
### Skill
infer-dependent-axes | Выводить обязательную дополнительную ось из уже заданных симметрий
### Question
Узор состоит из одинаковых точек внутри квадратной рамки. Он имеет три оси: вертикальную, горизонтальную и диагональ из левого верхнего угла в правый нижний. Другую диагональ ещё не проверяли. Что обязательно верно для неё? Рамка тоже учитывается при совмещении.
### Options
a | Вторая диагональ тоже обязательно является осью
b | Вторая диагональ может быть осью, а может не быть
c | Вторая диагональ обязательно не является осью
d | Вторая диагональ является осью только при чётном числе точек
### Answer
a
### Hint
Попробуйте получить отражение во второй диагонали, выполняя несколько отражений в уже известных осях. Не нужно угадывать конкретный узор.
### Theory
mirror, composition
### Explanation
Возьмём горизонтальную ось. Если сначала отразить точку в ней, затем в известной диагонали, а потом ещё раз в горизонтальной оси, получится отражение в другой диагонали. Два отражения «верх–низ» вокруг диагонального отражения меняют наклон зеркала: диагональ из верхнего левого в нижний правый превращается в диагональ из нижнего левого в верхний правый. Это верно для любого места, а не только для одного примера на рисунке. Каждое из трёх действий совмещает данный узор с собой, поэтому и весь результат совмещает его с собой. Вторая диагональ обязательно является осью. Чётность числа точек не нужна: к полностью симметричному узору можно добавить одну точку в центре, не нарушив ни одной оси.
### Errors
b | В этом случае оси связаны: отражение в другой диагонали можно составить из трёх отражений в уже имеющихся осях. Свободного выбора нет.
c | Вторая диагональ получается последовательностью сохраняющих узор отражений, поэтому она тоже сохраняет его.
d | Центральная точка неподвижна при каждом из сгибов. Один центр или узор с добавленным центром даёт нечётное число точек и все четыре оси.
### Figures
[{"id":"axes","target":"question","description":"Квадратная рамка; показаны вертикальная, горизонтальная и диагональ из верхнего левого в нижний правый. Точки конкретного узора не заданы.","shapes":[{"id":"frame","type":"polygon","points":[[15,15],[85,15],[85,85],[15,85]]},{"id":"v","type":"line","from":[50,10],"to":[50,90],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"h","type":"line","from":[10,50],"to":[90,50],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"d","type":"line","from":[15,85],"to":[85,15],"dashed":true,"color":"red","strokeWidth":2.5}]}]

# rotation | Поворот
## sym-quarter-turn | 1
### Skill
quarter-turn | Определять направление стрелки после четверти оборота
### Question
Стрелка смотрит вверх. Её повернули на четверть оборота по часовой стрелке вокруг середины. Куда она теперь смотрит?
### Options
a | Влево
b | Вправо
c | Вниз
d | Вверх
### Answer
b
### Hint
Представьте движение стрелки часов от числа 12.
### Theory
turn
### Explanation
За четверть оборота по часовой стрелке верхний конец переходит на правую сторону. Стрелка будет смотреть вправо.
### Errors
a | Влево получается при четверти оборота против часовой стрелки.
c | Вниз получается после половины оборота.
d | Направление вверх вернётся после полного оборота.
### Figures
[{"id":"view","target":"question","description":"Стрелка направлена вверх; точка O отмечает середину.","shapes":[{"id":"up","type":"arrow","from":[50,25],"to":[50,75],"strokeWidth":2.5},{"id":"o","type":"point","at":[50,50]},{"id":"on","type":"label","at":[61,47],"text":"O"}]},{"id":"result","target":"explanation","description":"Исходная стрелка вверх и её положение после четверти оборота по часовой стрелке.","shapes":[{"id":"up","type":"arrow","from":[50,25],"to":[50,75],"strokeWidth":2.5},{"id":"right","type":"rotate","source":"up","center":[50,50],"angle":-90},{"id":"o","type":"point","at":[50,50]}]}]

## sym-half-turn | 1
### Skill
half-turn-point | Определять положение точки после половины оборота вокруг заданного центра
### Question
На рисунке точка A расположена выше и левее центра O. Её поворачивают на половину оборота вокруг O. Где окажется образ A?
### Options
a | Выше и левее O
b | Выше и правее O
c | Ниже и правее O
d | Ниже и левее O
### Answer
c
### Hint
При половине оборота центр остаётся посередине между точкой и её новым местом.
### Theory
turn
### Explanation
Направление от O к A — вверх и влево. Противоположное направление — вниз и вправо. Образ A окажется ниже и правее O, а O будет серединой отрезка между точкой и образом.
### Errors
a | Это исходная сторона центра, поворот ещё не выполнен.
b | Изменена только левая сторона, но верх тоже должен стать низом.
d | Изменён только верх, но левая сторона тоже должна стать правой.
### Figures
[{"id":"halfturn-q","target":"question","description":"A находится выше и левее центра O.","shapes":[{"id":"a","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[30,70]},{"id":"o","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[50,50]},{"id":"radius","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[30,70],"to":[50,50]},{"id":"an","type":"label","color":"ink","at":[25,77],"text":"A"},{"id":"on","type":"label","color":"ink","at":[56,51],"text":"O"}]},{"id":"halfturn-e","target":"explanation","description":"A и её образ после половины оборота лежат по разные стороны O; O — середина отрезка между ними.","shapes":[{"id":"a","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[30,70]},{"id":"image","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[70,30]},{"id":"o","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[50,50]},{"id":"pair","type":"line","color":"ink","dashed":true,"strokeWidth":1,"from":[30,70],"to":[70,30]},{"id":"an","type":"label","color":"ink","at":[25,77],"text":"A"},{"id":"in","type":"label","color":"ink","at":[76,25],"text":"A′"},{"id":"on","type":"label","color":"ink","at":[56,51],"text":"O"}]}]

## sym-rectangle-turn | 2
### Skill
rotation-invariance | Проверять совпадение заданной фигуры с собой при повороте
### Question
Прямоугольник без меток шире, чем выше. Его вращают вокруг середины. Какой самый маленький из названных поворотов совместит его с прежним местом?
### Options
a | Четверть оборота
b | Половина оборота
c | Три четверти оборота
d | Полный оборот
### Answer
b
### Hint
Проверьте, куда попадают длинные стороны.
### Theory
turn
### Explanation
После четверти оборота ширина и высота поменяются местами, и фигура не совпадёт. После половины противоположные стороны совпадут. Самый маленький подходящий поворот — половина оборота.
### Errors
a | Четверть оборота меняет местами разные ширину и высоту.
c | Три четверти оборота также меняют расположение длинных сторон.
d | Полный оборот подходит, но половина — меньший подходящий поворот.
### Figures
[{"id":"view","target":"question","description":"Непомеченный прямоугольник и его центр O.","shapes":[{"id":"rect","type":"polygon","points":[[15,30],[85,30],[85,70],[15,70]]},{"id":"o","type":"point","at":[50,50]},{"id":"on","type":"label","at":[58,50],"text":"O"}]}]

## sym-flag-turn | 3
### Skill
successive-turns | Определять положение метки после последовательных поворотов
### Question
У квадратной карточки только верхний правый угол помечен точкой. Карточку повернули вокруг середины сначала на четверть оборота по часовой стрелке, затем на половину оборота. В каком углу листа окажется метка?
### Options
a | В верхнем правом
b | В нижнем правом
c | В нижнем левом
d | В верхнем левом
### Answer
d
### Hint
Проследите положение метки после каждого из двух поворотов.
### Theory
turn
### Explanation
Первый поворот переносит верхний правый угол в нижний правый. Половина оборота переносит его в противоположный, верхний левый. Метка окажется в верхнем левом углу. На схеме 0 — исходное положение, 1 — после первого шага, 2 — после второго.
### Errors
a | Один полный оборот вернул бы метку, но сделаны три четверти.
b | Это промежуточное положение после первого поворота.
c | Это результат половины оборота из начального положения без первого шага.
### Figures
[{"id":"flag-q","target":"question","description":"На квадратной карточке отмечен только верхний правый угол.","shapes":[{"id":"square","type":"polygon","color":"ink","dashed":false,"strokeWidth":2.5,"fill":"none","points":[[20,20],[80,20],[80,80],[20,80]]},{"id":"mark","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[80,80]}]},{"id":"flag-e","target":"explanation","description":"Метка идёт из верхнего правого угла в нижний правый, затем в верхний левый; числа 0, 1 и 2 обозначают исходное положение и шаги.","shapes":[{"id":"square","type":"polygon","color":"ink","dashed":false,"strokeWidth":2.5,"fill":"none","points":[[20,20],[80,20],[80,80],[20,80]]},{"id":"mark","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[80,80]},{"id":"first","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[80,20.000000000000004]},{"id":"second","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[20.000000000000004,80]},{"id":"n0","type":"label","color":"ink","at":[87,87],"text":"0"},{"id":"n1","type":"label","color":"ink","at":[87,13],"text":"1"},{"id":"n2","type":"label","color":"ink","at":[13,87],"text":"2"}]}]

## sym-turn-center | 3
### Skill
half-turn-point | Определять положение точки после половины оборота вокруг заданного центра
### Question
Точка A на одну клетку правее и на одну клетку выше точки O. Теперь поворачивают O на половину оборота вокруг A. Где окажется новое место O относительно его старого места?
### Options
a | На две клетки правее и на две выше
b | На одну клетку правее и на одну выше
c | На две клетки левее и на две ниже
d | На том же месте
### Answer
a
### Hint
Отметьте, какая точка движется, а какая остаётся неподвижной. Проследите только движущуюся точку.
### Theory
turn
### Explanation
От старого O до A нужно пройти одну клетку вправо и вверх. После A до нового O нужно пройти столько же в том же направлении. Новое место — на две клетки правее и на две выше старого O.
### Errors
b | Так можно дойти лишь до центра A, то есть до половины пути.
c | Это направление от A к старому O, а нужен путь через центр дальше.
d | На месте остался бы центр A; O не является центром.
### Figures
[{"id":"center-q","target":"question","description":"A на одну клетку правее и выше O; центр предстоящего поворота — A.","shapes":[{"id":"v0","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,20],"to":[20,80]},{"id":"v1","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[30,20],"to":[30,80]},{"id":"v2","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[40,20],"to":[40,80]},{"id":"v3","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[50,20],"to":[50,80]},{"id":"v4","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[60,20],"to":[60,80]},{"id":"v5","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[70,20],"to":[70,80]},{"id":"v6","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[80,20],"to":[80,80]},{"id":"h0","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,20],"to":[80,20]},{"id":"h1","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,30],"to":[80,30]},{"id":"h2","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,40],"to":[80,40]},{"id":"h3","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,50],"to":[80,50]},{"id":"h4","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,60],"to":[80,60]},{"id":"h5","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,70],"to":[80,70]},{"id":"h6","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,80],"to":[80,80]},{"id":"o","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[40,40]},{"id":"a","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[50,50]},{"id":"on","type":"label","color":"ink","at":[34,34],"text":"O"},{"id":"an","type":"label","color":"ink","at":[56,54],"text":"A"}]},{"id":"center-e","target":"explanation","description":"Половина оборота вокруг A переводит O через A в точку O′.","shapes":[{"id":"v0","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,20],"to":[20,80]},{"id":"v1","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[30,20],"to":[30,80]},{"id":"v2","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[40,20],"to":[40,80]},{"id":"v3","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[50,20],"to":[50,80]},{"id":"v4","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[60,20],"to":[60,80]},{"id":"v5","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[70,20],"to":[70,80]},{"id":"v6","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[80,20],"to":[80,80]},{"id":"h0","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,20],"to":[80,20]},{"id":"h1","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,30],"to":[80,30]},{"id":"h2","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,40],"to":[80,40]},{"id":"h3","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,50],"to":[80,50]},{"id":"h4","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,60],"to":[80,60]},{"id":"h5","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,70],"to":[80,70]},{"id":"h6","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,80],"to":[80,80]},{"id":"o","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[40,40]},{"id":"a","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[50,50]},{"id":"image","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[60,60]},{"id":"pair","type":"line","color":"ink","dashed":true,"strokeWidth":1,"from":[40,40],"to":[60,60]},{"id":"on","type":"label","color":"ink","at":[34,34],"text":"O"},{"id":"an","type":"label","color":"ink","at":[56,47],"text":"A"},{"id":"in","type":"label","color":"ink","at":[67,66],"text":"O′"}]}]

## sym-missing-petal | 2
### Skill
complete-half-turn | Дополнять узор до совпадения после половины оборота
### Question
Четыре одинаковых кружка стоят вокруг центра: сверху, справа, снизу и слева. В верхнем и нижнем по две точки вдоль линии к центру, на одинаковых расстояниях от него. В правом одна точка у внешнего края, левый пуст. Нужно добавить точки только в левый кружок, чтобы узор совпадал после половины оборота. Сколько добавить?
### Options
a | 0
c | 1
b | 2
d | 3
### Answer
c
### Hint
При половине оборота сравнивайте противоположные кружки.
### Theory
turn, whole-pattern
### Explanation
Верхний и нижний кружки уже образуют подходящую пару. Левый должен совпасть с правым, где одна точка у внешнего края. В левый кружок нужно добавить одну точку в соответствующем месте.
### Errors
a | Левый и правый кружки остались бы разными.
b | Две точки копировали бы верхний кружок, но он не противоположен левому.
d | Три точки не совпадают с одной точкой справа.
### Figures
[{"id":"view","target":"question","description":"Четыре кружка вокруг центра: верхний и нижний с двумя точками, правый с точкой у внешнего края, левый без точек.","shapes":[{"id":"up","type":"circle","center":[50,77],"radius":12},{"id":"down","type":"circle","center":[50,23],"radius":12},{"id":"right","type":"circle","center":[77,50],"radius":12},{"id":"left","type":"circle","center":[23,50],"radius":12},{"id":"u1","type":"point","at":[50,72]},{"id":"u2","type":"point","at":[50,82]},{"id":"d1","type":"point","at":[50,18]},{"id":"d2","type":"point","at":[50,28]},{"id":"r1","type":"point","at":[82,50]},{"id":"o","type":"point","at":[50,50]},{"id":"on","type":"label","at":[50,59],"text":"O"}]},{"id":"result","target":"explanation","description":"После дополнения у левого края левого кружка появилась одна точка.","shapes":[{"id":"up","type":"circle","center":[50,77],"radius":12},{"id":"down","type":"circle","center":[50,23],"radius":12},{"id":"right","type":"circle","center":[77,50],"radius":12},{"id":"left","type":"circle","center":[23,50],"radius":12},{"id":"u1","type":"point","at":[50,72]},{"id":"u2","type":"point","at":[50,82]},{"id":"d1","type":"point","at":[50,18]},{"id":"d2","type":"point","at":[50,28]},{"id":"r1","type":"point","at":[82,50]},{"id":"l1","type":"rotate","source":"r1","center":[50,50],"angle":180}]}]

## sym-letter-turn | 2
### Skill
rotation-invariance | Проверять совпадение заданной фигуры с собой при повороте
### Question
На карточке нарисована буква Н: две одинаковые вертикальные палочки и перекладина точно посередине. Украшений нет. Что произойдёт с рисунком после половины оборота вокруг его середины?
### Options
a | Совпадёт только перекладина
b | Получится другая форма
c | Совпадут палочки, но не перекладина
d | Весь рисунок совпадёт с прежним
### Answer
d
### Hint
Смотрите на расположение трёх отрезков, а не на название буквы.
### Theory
turn
### Explanation
Половина оборота меняет местами равные вертикальные палочки. Средняя перекладина занимает прежнее место. Поэтому весь рисунок буквы Н совпадёт с прежним.
### Errors
a | Вертикальные палочки тоже совпадут, поменявшись местами.
b | В данном точном начертании все три части сохраняют общее расположение.
c | Перекладина находится точно посередине и также совпадает.
### Figures
[{"id":"view","target":"question","description":"Точное начертание Н: две вертикальные линии с перекладиной посередине.","shapes":[{"id":"left","type":"line","from":[30,20],"to":[30,80],"strokeWidth":2.5},{"id":"right","type":"line","from":[70,20],"to":[70,80],"strokeWidth":2.5},{"id":"bar","type":"line","from":[30,50],"to":[70,50],"strokeWidth":2.5}]}]

## sym-turn-fixed | 1
### Skill
rotation-center-fixed | Определять положение самого центра при повороте
### Question
Квадратную карточку повернули вокруг точки O в её середине. Где окажется сама точка O?
### Options
a | В верхнем углу карточки
b | В нижнем углу карточки
c | На прежнем месте
d | В середине правой стороны
### Answer
c
### Hint
Представьте, что карточка закреплена кнопкой в O.
### Theory
turn
### Explanation
Центр — неподвижная точка поворота. Остальные точки движутся вокруг него. O останется на прежнем месте.
### Errors
a | Угол перемещается вокруг O, но O не переходит в угол.
b | Поворот не переносит свой центр в нижний угол.
d | Середина стороны вращается вокруг O, а не становится новым местом O.
### Figures
[{"id":"view","target":"question","description":"Квадратная карточка с точкой O посередине.","shapes":[{"id":"sq","type":"polygon","points":[[20,20],[80,20],[80,80],[20,80]]},{"id":"o","type":"point","at":[50,50]},{"id":"o-name","type":"label","at":[50,59],"text":"O"}]}]

## sym-quarter-mark | 3
### Skill
rotate-marked-shape | Поворачивать фигуру вместе с её дополнительной меткой
### Question
Стрелка направлена вверх, а маленький кружок находится справа от её верхнего конца. Весь рисунок поворачивают на четверть оборота против часовой стрелки вокруг O — середины стрелки. Какой результат получится?
### Options
a | Стрелка влево, кружок над её левым концом
b | Стрелка влево, кружок под её левым концом
c | Стрелка вправо, кружок под её правым концом
d | Стрелка вверх, кружок слева от верхнего конца
### Answer
a
### Hint
Поворачивайте и стрелку, и кружок вокруг одного центра.
### Theory
turn, whole-pattern
### Explanation
При четверти оборота против часовой стрелки верх переходит влево, а правая сторона — вверх. Кружок сначала справа от верхнего конца: его смещение вправо становится смещением вверх. Поэтому кружок будет над левым концом; стрелка направлена влево.
### Errors
b | Это положение кружка получается, если повернуть лишь направление стрелки, но неверно перенести правую сторону метки вниз.
c | Так получится при четверти оборота по часовой стрелке, то есть в противоположную сторону.
d | Направление стрелки тоже должно измениться: поворачивается весь рисунок, а не одна метка.
### Figures
[{"id":"view","target":"question","description":"Вертикальная стрелка вверх; справа от верхнего конца маленький кружок, середина O.","shapes":[{"id":"up","type":"arrow","from":[50,25],"to":[50,75],"strokeWidth":2.5},{"id":"mark","type":"circle","center":[65,75],"radius":3},{"id":"o","type":"point","at":[50,50]},{"id":"on","type":"label","at":[42,45],"text":"O"}]},{"id":"result","target":"explanation","description":"Исходный рисунок и четверть оборота против часовой стрелки.","shapes":[{"id":"up","type":"arrow","from":[50,25],"to":[50,75],"strokeWidth":2.5},{"id":"mark","type":"circle","center":[65,75],"radius":3},{"id":"result-arrow","type":"rotate","source":"up","center":[50,50],"angle":90},{"id":"result-mark","type":"rotate","source":"mark","center":[50,50],"angle":90},{"id":"o","type":"point","at":[50,50]}]}]

## sym-turn-off-center | 4
### Skill
track-rotation-center | Учитывать, какой центр указан для каждого поворота
### Question
На линии O и A разделены двумя клетками, A справа от O. Сначала точку P, стоящую в O, повернули на пол-оборота вокруг A. Затем полученную точку повернули на пол-оборота вокруг прежнего O. Где окажется P относительно O?
### Options
a | На четыре клетки слева
b | На две клетки слева
c | В точке O
d | На четыре клетки справа
### Answer
a
### Hint
После каждого шага отмечайте новое положение движущейся точки; центры остаются на листе.
### Theory
turn, composition
### Explanation
Первый центр A находится на две клетки справа от O. После пол-оборота P будет ещё на две клетки правее A, то есть на четыре клетки справа от O. Второй пол-оборот вокруг O перенесёт её на четыре клетки слева от O. Итог — четыре клетки слева.
### Errors
b | Такой ответ учитывает только расстояние между центрами; после первого шага P уже на четыре клетки от O.
c | Два пол-оборота отменяют друг друга лишь при одном и том же центре.
d | Это промежуточное место после первого шага; второй шаг переносит точку на другую сторону O.
### Figures
[{"id":"view","target":"question","description":"Горизонтальная линия с клеточными делениями: O и P в одной точке, A на две клетки правее.","shapes":[{"id":"gx-10","type":"line","from":[10,10],"to":[10,90],"color":"muted","strokeWidth":1},{"id":"gy-10","type":"line","from":[10,10],"to":[90,10],"color":"muted","strokeWidth":1},{"id":"gx-20","type":"line","from":[20,10],"to":[20,90],"color":"muted","strokeWidth":1},{"id":"gy-20","type":"line","from":[10,20],"to":[90,20],"color":"muted","strokeWidth":1},{"id":"gx-30","type":"line","from":[30,10],"to":[30,90],"color":"muted","strokeWidth":1},{"id":"gy-30","type":"line","from":[10,30],"to":[90,30],"color":"muted","strokeWidth":1},{"id":"gx-40","type":"line","from":[40,10],"to":[40,90],"color":"muted","strokeWidth":1},{"id":"gy-40","type":"line","from":[10,40],"to":[90,40],"color":"muted","strokeWidth":1},{"id":"gx-50","type":"line","from":[50,10],"to":[50,90],"color":"muted","strokeWidth":1},{"id":"gy-50","type":"line","from":[10,50],"to":[90,50],"color":"muted","strokeWidth":1},{"id":"gx-60","type":"line","from":[60,10],"to":[60,90],"color":"muted","strokeWidth":1},{"id":"gy-60","type":"line","from":[10,60],"to":[90,60],"color":"muted","strokeWidth":1},{"id":"gx-70","type":"line","from":[70,10],"to":[70,90],"color":"muted","strokeWidth":1},{"id":"gy-70","type":"line","from":[10,70],"to":[90,70],"color":"muted","strokeWidth":1},{"id":"gx-80","type":"line","from":[80,10],"to":[80,90],"color":"muted","strokeWidth":1},{"id":"gy-80","type":"line","from":[10,80],"to":[90,80],"color":"muted","strokeWidth":1},{"id":"gx-90","type":"line","from":[90,10],"to":[90,90],"color":"muted","strokeWidth":1},{"id":"gy-90","type":"line","from":[10,90],"to":[90,90],"color":"muted","strokeWidth":1},{"id":"o","type":"point","at":[40,50]},{"id":"on","type":"label","at":[37,39],"text":"O, P"},{"id":"a","type":"point","at":[60,50]},{"id":"a-name","type":"label","at":[60,59],"text":"A"}]}]

## sym-turn-minimum | 2
### Skill
rotation-invariance | Проверять совпадение заданной фигуры с собой при повороте
### Question
У квадратной карточки отмечен только один угол. Какой наименьший из перечисленных поворотов вокруг середины совместит весь рисунок, включая метку, с первоначальным?
### Options
a | Четверть оборота
b | Половина оборота
c | Три четверти оборота
d | Полный оборот
### Answer
d
### Hint
Проследите метку, а не только квадратный контур.
### Theory
turn, whole-pattern
### Explanation
После четверти, половины и трёх четвертей оборота метка перейдёт в другой угол. Только полный оборот вернёт её в исходный угол вместе со всем контуром. Наименьший подходящий из названных — полный оборот.
### Errors
a | Совпадёт контур квадрата, но метка попадёт в соседний угол.
b | Метка попадёт в противоположный угол, где первоначально её не было.
c | Метка окажется в другом соседнем углу; весь рисунок не совпадёт.
### Figures
[{"id":"view","target":"question","description":"Квадрат с единственной точкой возле верхнего левого угла и центром O.","shapes":[{"id":"sq","type":"polygon","points":[[20,20],[80,20],[80,80],[20,80]]},{"id":"mark","type":"circle","center":[28,72],"radius":2},{"id":"o","type":"point","at":[50,50]},{"id":"o-name","type":"label","at":[50,59],"text":"O"}]}]

## sym-turn-center-find | 3
### Skill
find-half-turn-center | Находить центр полуповорота по исходному и новому месту точки
### Question
После половины оборота точка A попала в B. На сетке показаны четыре возможных центра: K, L, M и N. Какой из них мог быть центром этого поворота?
### Options
a | K
b | L
c | M
d | N
### Answer
c
### Hint
Центр должен быть одинаково далеко от начального и конечного положения и лежать между ними.
### Theory
turn
### Explanation
При полуповороте центр лежит посередине отрезка от A до B. На рисунке это M: от A до M три клетки вправо и две вверх, и от M до B столько же. Центр — M.
### Errors
a | K лежит между A и B по горизонтали, но не делит соединение пополам.
b | L выше отрезка AB; через него нельзя провести прямой путь от A к противоположной точке B.
d | N не лежит посередине отрезка AB: расстояния от N до A и B различны.
### Figures
[{"id":"view","target":"question","description":"Клетчатое поле: A слева внизу, B справа вверху; K, L, M и отдельная точка N — кандидаты центра.","shapes":[{"id":"gx-10","type":"line","from":[10,10],"to":[10,90],"color":"muted","strokeWidth":1},{"id":"gy-10","type":"line","from":[10,10],"to":[90,10],"color":"muted","strokeWidth":1},{"id":"gx-20","type":"line","from":[20,10],"to":[20,90],"color":"muted","strokeWidth":1},{"id":"gy-20","type":"line","from":[10,20],"to":[90,20],"color":"muted","strokeWidth":1},{"id":"gx-30","type":"line","from":[30,10],"to":[30,90],"color":"muted","strokeWidth":1},{"id":"gy-30","type":"line","from":[10,30],"to":[90,30],"color":"muted","strokeWidth":1},{"id":"gx-40","type":"line","from":[40,10],"to":[40,90],"color":"muted","strokeWidth":1},{"id":"gy-40","type":"line","from":[10,40],"to":[90,40],"color":"muted","strokeWidth":1},{"id":"gx-50","type":"line","from":[50,10],"to":[50,90],"color":"muted","strokeWidth":1},{"id":"gy-50","type":"line","from":[10,50],"to":[90,50],"color":"muted","strokeWidth":1},{"id":"gx-60","type":"line","from":[60,10],"to":[60,90],"color":"muted","strokeWidth":1},{"id":"gy-60","type":"line","from":[10,60],"to":[90,60],"color":"muted","strokeWidth":1},{"id":"gx-70","type":"line","from":[70,10],"to":[70,90],"color":"muted","strokeWidth":1},{"id":"gy-70","type":"line","from":[10,70],"to":[90,70],"color":"muted","strokeWidth":1},{"id":"gx-80","type":"line","from":[80,10],"to":[80,90],"color":"muted","strokeWidth":1},{"id":"gy-80","type":"line","from":[10,80],"to":[90,80],"color":"muted","strokeWidth":1},{"id":"gx-90","type":"line","from":[90,10],"to":[90,90],"color":"muted","strokeWidth":1},{"id":"gy-90","type":"line","from":[10,90],"to":[90,90],"color":"muted","strokeWidth":1},{"id":"a","type":"point","at":[20,30]},{"id":"a-name","type":"label","at":[20,39],"text":"A"},{"id":"b","type":"point","at":[80,70]},{"id":"bn","type":"label","at":[86,77],"text":"B"},{"id":"k","type":"point","at":[40,40]},{"id":"kn","type":"label","at":[35,33],"text":"K"},{"id":"l","type":"point","at":[50,70]},{"id":"ln","type":"label","at":[50,81],"text":"L"},{"id":"m","type":"point","at":[50,50]},{"id":"mn","type":"label","at":[56,47],"text":"M"},{"id":"n","type":"point","at":[80,40]},{"id":"nn","type":"label","at":[86,36],"text":"N"}]}]

## sym-turn-unknown | 4
### Skill
infer-turn-from-mark | Восстанавливать поворот по метке и переносить другую деталь
### Question
Квадратную карточку один раз повернули вокруг середины по часовой стрелке. Известно, что сделали один из трёх поворотов: на четверть, на половину или на три четверти оборота. Метка из верхнего левого угла оказалась в верхнем правом. До поворота стрелка в центре смотрела влево. Куда она смотрит теперь?
### Options
a | Влево
b | Вниз
c | Вправо
d | Вверх
### Answer
d
### Hint
Сначала восстановите поворот по перемещению угла, затем примените его к стрелке.
### Theory
turn
### Explanation
Верхний левый угол переходит в верхний правый после четверти оборота по часовой стрелке. Такой поворот меняет направление «влево» на «вверх». Стрелка теперь смотрит вверх.
### Errors
a | Это прежнее направление без поворота.
b | Это четверть оборота против часовой стрелки; она перенесла бы метку в нижний левый угол.
c | Это половина оборота; при ней метка попала бы в нижний правый угол.
### Figures
[{"id":"view","target":"question","description":"Исходная квадратная карточка с меткой в верхнем левом углу и стрелкой влево в центре.","shapes":[{"id":"sq","type":"polygon","points":[[20,20],[80,20],[80,80],[20,80]]},{"id":"mark","type":"circle","center":[25,75],"radius":2},{"id":"a","type":"arrow","from":[63,50],"to":[37,50],"strokeWidth":2.5}]}]

## sym-two-centers | 4
### Skill
compose-half-turn-centers | Выводить общее перемещение после полуповоротов вокруг разных центров
### Question
На клетчатом поле проведена горизонтальная прямая. Центры K и L лежат на ней, K на одну клетку левее L. Любую точку P этой прямой сначала поворачивают на пол-оборота вокруг K, затем полученное место — на пол-оборота вокруг L. Как итоговое место связано с исходным для всех P, в том числе вне отрезка KL?
### Options
a | Всегда на две клетки правее
b | Всегда на одну клетку правее
c | Всегда на исходном месте
d | Для разных P направление обязательно разное
### Answer
a
### Hint
Проверьте точку между центрами и точку вне них. Сравните оба результата относительно начального места.
### Theory
turn, composition
### Explanation
Можно мысленно вернуть второе зеркало-центр L в K: два полуповорота вокруг одного K вернули бы P на место. Но перенос центра второго полуповорота на одну клетку вправо переносит его результат на две клетки вправо: одна клетка до центра и ещё одна после него. Это не зависит от места P. Например, P=K сначала остаётся в K, затем оказывается на две клетки справа от K; для P=L первый шаг даёт точку на одну клетку слева от K, второй — на три справа от K, снова на две правее начала. Общее перемещение — две клетки вправо.
### Errors
b | Сдвиг центра на клетку меняет обе половины расстояния при полуповороте, поэтому итоговое смещение вдвое больше.
c | Два полуповорота возвращают точку лишь при одинаковых центрах; K и L различны.
d | Расстояние до центров может быть разным, но итоговый перенос от переставления центра второй операции один и тот же для всех P.
### Figures
[{"id":"view","target":"question","description":"Клетчатое поле с горизонтальной прямой: K и L на соседних узлах сетки. Начальное место P на прямой не задано.","shapes":[{"id":"gx-10","type":"line","from":[10,10],"to":[10,90],"color":"muted","strokeWidth":1},{"id":"gy-10","type":"line","from":[10,10],"to":[90,10],"color":"muted","strokeWidth":1},{"id":"gx-20","type":"line","from":[20,10],"to":[20,90],"color":"muted","strokeWidth":1},{"id":"gy-20","type":"line","from":[10,20],"to":[90,20],"color":"muted","strokeWidth":1},{"id":"gx-30","type":"line","from":[30,10],"to":[30,90],"color":"muted","strokeWidth":1},{"id":"gy-30","type":"line","from":[10,30],"to":[90,30],"color":"muted","strokeWidth":1},{"id":"gx-40","type":"line","from":[40,10],"to":[40,90],"color":"muted","strokeWidth":1},{"id":"gy-40","type":"line","from":[10,40],"to":[90,40],"color":"muted","strokeWidth":1},{"id":"gx-50","type":"line","from":[50,10],"to":[50,90],"color":"muted","strokeWidth":1},{"id":"gy-50","type":"line","from":[10,50],"to":[90,50],"color":"muted","strokeWidth":1},{"id":"gx-60","type":"line","from":[60,10],"to":[60,90],"color":"muted","strokeWidth":1},{"id":"gy-60","type":"line","from":[10,60],"to":[90,60],"color":"muted","strokeWidth":1},{"id":"gx-70","type":"line","from":[70,10],"to":[70,90],"color":"muted","strokeWidth":1},{"id":"gy-70","type":"line","from":[10,70],"to":[90,70],"color":"muted","strokeWidth":1},{"id":"gx-80","type":"line","from":[80,10],"to":[80,90],"color":"muted","strokeWidth":1},{"id":"gy-80","type":"line","from":[10,80],"to":[90,80],"color":"muted","strokeWidth":1},{"id":"gx-90","type":"line","from":[90,10],"to":[90,90],"color":"muted","strokeWidth":1},{"id":"gy-90","type":"line","from":[10,90],"to":[90,90],"color":"muted","strokeWidth":1},{"id":"base","type":"line","from":[10,50],"to":[90,50]},{"id":"tick0","type":"line","from":[10,47],"to":[10,53]},{"id":"tick1","type":"line","from":[20,47],"to":[20,53]},{"id":"tick2","type":"line","from":[30,47],"to":[30,53]},{"id":"tick3","type":"line","from":[40,47],"to":[40,53]},{"id":"tick4","type":"line","from":[50,47],"to":[50,53]},{"id":"tick5","type":"line","from":[60,47],"to":[60,53]},{"id":"tick6","type":"line","from":[70,47],"to":[70,53]},{"id":"tick7","type":"line","from":[80,47],"to":[80,53]},{"id":"tick8","type":"line","from":[90,47],"to":[90,53]},{"id":"k","type":"point","at":[40,50]},{"id":"k-name","type":"label","at":[40,59],"text":"K"},{"id":"l","type":"point","at":[50,50]},{"id":"l-name","type":"label","at":[50,59],"text":"L"}]}]

## sym-turn-board | 5
### Skill
repair-quarter-pattern | Находить минимальные изменения узора для четверти оборота
### Question
Девять маленьких стрелок стоят в клетках квадрата 3 × 3. За одно изменение можно повернуть одну стрелку в любое из четырёх направлений или заменить её кружком без меток. Позиции менять нельзя. Какое наименьшее число изменений нужно, чтобы весь узор совпадал после четверти оборота по часовой стрелке вокруг середины квадрата?
### Options
a | 2
b | 3
c | 4
d | 5
### Answer
c
### Hint
Проследите отдельно угловые клетки, середины сторон и центральную клетку. Для каждого круга перемещений выберите, что можно оставить.
### Theory
turn, minimal-completion
### Explanation
Центральная стрелка остаётся в своей клетке, но меняет направление, поэтому её обязательно заменить кружком: одно изменение. Для углов можно оставить верхнюю левую стрелку вверх, верхнюю правую вправо и нижнюю правую вниз; нижнюю левую нужно направить влево: ещё одно изменение. У середин сторон верхняя стрелка вверх и нижняя вниз согласованы, но правую нужно направить вправо, левую — влево: ещё два изменения. Меньше двух изменений в этой группе нельзя: из четырёх возможных исходных направлений ни одно не согласует больше двух имеющихся стрелок. Замена всей четвёрки кружками потребовала бы четыре изменения. Всего минимум — четыре изменения.
### Errors
a | Одного исправления центра и одного угла недостаточно: середины сторон всё ещё не совпадут после четверти оборота.
b | В группе середин сторон нельзя сохранить три стрелки: любые три содержат несовместимую пару. Нужно два изменения в этой группе.
d | Четырёх достаточно: заменить центр кружком, повернуть нижнюю левую угловую и две боковые стрелки. Поэтому пять не минимум.
### Figures
[{"id":"view","target":"question","description":"Квадратная сетка 3 на 3. Направления по рядам: вверх, вверх, вправо; вверх, вверх, вверх; вниз, вниз, вниз.","shapes":[{"id":"x0","type":"line","from":[12.5,12.5],"to":[12.5,87.5],"color":"muted"},{"id":"y0","type":"line","from":[12.5,12.5],"to":[87.5,12.5],"color":"muted"},{"id":"x1","type":"line","from":[37.5,12.5],"to":[37.5,87.5],"color":"muted"},{"id":"y1","type":"line","from":[12.5,37.5],"to":[87.5,37.5],"color":"muted"},{"id":"x2","type":"line","from":[62.5,12.5],"to":[62.5,87.5],"color":"muted"},{"id":"y2","type":"line","from":[12.5,62.5],"to":[87.5,62.5],"color":"muted"},{"id":"x3","type":"line","from":[87.5,12.5],"to":[87.5,87.5],"color":"muted"},{"id":"y3","type":"line","from":[12.5,87.5],"to":[87.5,87.5],"color":"muted"},{"id":"a00","type":"arrow","from":[25,68],"to":[25,82],"strokeWidth":2.5},{"id":"a01","type":"arrow","from":[50,68],"to":[50,82],"strokeWidth":2.5},{"id":"a02","type":"arrow","from":[68,75],"to":[82,75],"strokeWidth":2.5},{"id":"a10","type":"arrow","from":[25,43],"to":[25,57],"strokeWidth":2.5},{"id":"a11","type":"arrow","from":[50,43],"to":[50,57],"strokeWidth":2.5},{"id":"a12","type":"arrow","from":[75,43],"to":[75,57],"strokeWidth":2.5},{"id":"a20","type":"arrow","from":[25,32],"to":[25,18],"strokeWidth":2.5},{"id":"a21","type":"arrow","from":[50,32],"to":[50,18],"strokeWidth":2.5},{"id":"a22","type":"arrow","from":[75,32],"to":[75,18],"strokeWidth":2.5}]}]

# symmetry-combinations | Сочетания и узоры
## sym-two-mirrors | 3
### Skill
compose-reflections | Определять результат последовательных отражений
### Question
Две линии проходят через O: одна вертикально, другая горизонтально. Точку сначала отражают в вертикальной линии, потом в горизонтальной. Какое одно движение даст то же место для любой точки?
### Options
a | Сдвиг на одну клетку вправо
b | Поворот на половину оборота вокруг O
c | Отражение только в вертикальной линии
d | Поворот на четверть оборота вокруг O
### Answer
b
### Hint
Проследите точку, которая находится выше и правее O.
### Theory
composition, mirror, turn
### Explanation
После двух отражений меняются обе стороны относительно O, а расстояния сохраняются. Это совпадает с половиной оборота вокруг O. Одно равносильное движение — половина оборота.
### Errors
a | Фиксированный сдвиг не оставляет O неподвижной.
c | Одно вертикальное отражение не меняет верх на низ.
d | Четверть оборота переносит точку на соседнюю, а не противоположную сторону.
### Figures
[{"id":"view","target":"question","description":"Вертикальная и горизонтальная пунктирные линии пересекаются в O; точка A выше и левее O.","shapes":[{"id":"v","type":"line","from":[50,10],"to":[50,90],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"h","type":"line","from":[10,50],"to":[90,50],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"o","type":"point","at":[50,50]},{"id":"on","type":"label","at":[57,44],"text":"O"},{"id":"a","type":"point","at":[25,75]},{"id":"a-name","type":"label","at":[25,84],"text":"A"}]}]

## sym-double-mirror | 2
### Skill
compose-reflections | Определять результат последовательных отражений
### Question
Фигуру отразили относительно прямой, затем получившуюся фигуру ещё раз отразили относительно той же прямой. Какое утверждение об окончательном рисунке верно для любой исходной фигуры?
### Options
a | На исходном месте
b | Дальше от прямой в два раза
c | На прямой целиком
d | На месте первого отражения
### Answer
a
### Hint
Проследите пару соответствующих точек по обе стороны прямой.
### Theory
composition, mirror, turn
### Explanation
Первое отражение переносит каждую точку через прямую на такое же расстояние. Второе возвращает её на первоначальную сторону и расстояние. Окончательный рисунок окажется на исходном месте.
### Errors
b | Каждое отражение сохраняет расстояние до прямой, не удваивает его.
c | На прямой остаются только точки, уже лежащие на ней.
d | Совпадение с первым отражением возможно у симметричной фигуры, но не является общим результатом двух отражений. Для любой фигуры гарантирован возврат на исходное место.
### Figures
[{"id":"view","target":"question","description":"Неравнобедренный треугольник слева от зеркала l.","shapes":[{"id":"mirror","type":"line","from":[50,10],"to":[50,90],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"mirror-name","type":"label","at":[56,92],"text":"l"},{"id":"tri","type":"polygon","points":[[15,25],[40,25],[32,75]]}]},{"id":"result","target":"explanation","description":"Треугольник и первое отражение. Повторное отражение возвращает исходный контур.","shapes":[{"id":"mirror","type":"line","from":[50,10],"to":[50,90],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"mirror-name","type":"label","at":[56,92],"text":"l"},{"id":"tri","type":"polygon","points":[[15,25],[40,25],[32,75]]},{"id":"once","type":"reflect","source":"tri","axis":[[50,0],[50,100]]},{"id":"twice","type":"reflect","source":"once","axis":[[50,0],[50,100]]}]}]

## sym-mirror-order | 4
### Skill
compose-reflections | Определять результат последовательных отражений
### Question
На рисунке вертикальная линия V и наклонная линия D пересекаются в O. D идёт из левого нижнего угла к правому верхнему под тем же наклоном к обеим сторонам клетки. Точка A находится на V выше O. Сравните два порядка: сначала V, затем D; сначала D, затем V. Где окажутся точки?
### Options
a | Обе справа от O
b | Обе слева от O
c | В первом случае справа, во втором слева
d | В первом случае слева, во втором справа
### Answer
c
### Hint
Точка на зеркальной линии при отражении в этой линии остаётся на месте.
### Theory
composition, mirror, turn
### Explanation
При порядке V, D точка A сначала стоит на месте, а затем попадает вправо от O. При порядке D, V она сначала попадает вправо, затем отражается влево. В первом случае точка справа от O, во втором слева.
### Errors
a | Второе отражение V во втором порядке переносит правую точку влево.
b | В первом порядке A сначала не движется, затем переходит вправо.
d | Так поменяны местами результаты двух названных порядков.
### Figures
[{"id":"order-q","target":"question","description":"Вертикальная V и наклонная D пересекаются в O; A на V выше O.","shapes":[{"id":"v","type":"line","color":"red","dashed":true,"strokeWidth":2.5,"from":[50,10],"to":[50,90]},{"id":"d","type":"line","color":"red","dashed":true,"strokeWidth":2.5,"from":[20,20],"to":[80,80]},{"id":"o","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[50,50]},{"id":"a","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[50,70]},{"id":"vn","type":"label","color":"ink","at":[50,95],"text":"V"},{"id":"dn","type":"label","color":"ink","at":[85,85],"text":"D"},{"id":"on","type":"label","color":"ink","at":[43,57],"text":"O"},{"id":"an","type":"label","color":"ink","at":[43,74],"text":"A"}]},{"id":"order-e","target":"explanation","description":"Отражения V затем D дают точку справа; D затем V дают точку слева от O.","shapes":[{"id":"v","type":"line","color":"red","dashed":true,"strokeWidth":2.5,"from":[50,10],"to":[50,90]},{"id":"d","type":"line","color":"red","dashed":true,"strokeWidth":2.5,"from":[20,20],"to":[80,80]},{"id":"a","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[50,70]},{"id":"vfirst","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[50,70]},{"id":"vd","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[70,50]},{"id":"dfirst","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[70,50]},{"id":"dv","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[30,50]},{"id":"o","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[50,50]},{"id":"right","type":"label","color":"ink","at":[79,43],"text":"V→D"},{"id":"left","type":"label","color":"ink","at":[21,43],"text":"D→V"},{"id":"on","type":"label","color":"ink","at":[57,28],"text":"O"}]}]

## sym-mirror-vs-turn | 3
### Skill
reflection-versus-turn | Различать образы фигуры при отражении и половине оборота
### Question
На рисунке стрелка смотрит вправо, а точка нарисована над её хвостом. Сравнивают отражение всего рисунка в вертикальном зеркале и половину оборота вокруг середины стрелки. Чем отличаются результаты?
### Options
a | Направлением стрелки: только отражение даёт влево
b | Оба рисунка полностью одинаковы
c | При отражении точка снизу, при повороте сверху
d | При отражении точка сверху, при повороте снизу
### Answer
d
### Hint
Следите и за направлением стрелки, и за стороной отдельной точки.
### Theory
composition, mirror, turn
### Explanation
Оба движения направят стрелку влево. Однако зеркало оставит точку над хвостом, а половина оборота перенесёт её под хвост. После отражения точка сверху, после поворота снизу.
### Errors
a | Половина оборота тоже направляет стрелку влево.
b | Различие видно по точке, даже если направления стрелок совпадут.
c | Перепутано действие зеркала и половины оборота на верх и низ.
### Figures
[{"id":"arrow-q","target":"question","description":"Стрелка направлена вправо; отдельная точка находится над её хвостом.","shapes":[{"id":"arrow","type":"polygon","color":"ink","dashed":false,"strokeWidth":2.5,"fill":"soft","points":[[20,45],[55,45],[55,35],[75,50],[55,65],[55,55],[20,55]]},{"id":"mark","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[30,65]}]}]

## sym-color-break | 2
### Skill
colored-axis | Проверять ось симметрии узора с учётом цветов
### Question
Четыре одинаковых кружка стоят по углам квадрата. Слева сверху и снизу кружки красные, справа сверху и снизу — синие. Цвет при совмещении тоже должен совпадать. Какая линия через середину квадрата является осью этого узора?
### Options
a | Только горизонтальная
b | Только вертикальная
c | Обе диагонали
d | Все четыре линии: горизонтальная, вертикальная и диагонали
### Answer
a
### Hint
Сравните не только места кружков, но и цвета пар.
### Theory
whole-pattern, mirror, turn
### Explanation
Горизонтальная линия совмещает верхний красный с нижним красным и верхний синий с нижним синим. Остальные названные линии смешивают цвета. Ось узора — только горизонтальная линия.
### Errors
b | Вертикальная линия совмещает красные кружки с синими.
c | При отражении по диагоналям некоторые красные и синие кружки поменяются местами.
d | Четыре оси есть у расположения без цвета, но условие требует сохранить цвета.
### Figures
[{"id":"view","target":"question","description":"Четыре кружка по углам квадрата: оба левых красные К, оба правых синие С.","shapes":[{"id":"lu","type":"circle","center":[25,75],"radius":7,"color":"red","fill":"red"},{"id":"ld","type":"circle","center":[25,25],"radius":7,"color":"red","fill":"red"},{"id":"ru","type":"circle","center":[75,75],"radius":7,"color":"blue","fill":"blue"},{"id":"rd","type":"circle","center":[75,25],"radius":7,"color":"blue","fill":"blue"},{"id":"ku","type":"label","at":[25,90],"text":"К"},{"id":"kd","type":"label","at":[25,10],"text":"К"},{"id":"su","type":"label","at":[75,90],"text":"С"},{"id":"sd","type":"label","at":[75,10],"text":"С"}]}]

## sym-border-pattern | 1
### Skill
reflected-pattern | Восстанавливать клеточный узор при отражении относительно прямой
### Question
В пяти клетках слева направо стоят: красный круг, синий квадрат, незакрашенный треугольник, пусто, красный круг. Какую фигуру поставить вместо пропуска, чтобы ряд имел показанную вертикальную ось? Стороны квадратов горизонтальны и вертикальны; у треугольника вершина точно над серединой основания.
### Options
a | Красный круг
b | Синий квадрат
c | Незакрашенный треугольник
d | Синий круг
### Answer
b
### Hint
Найдите клетку, которая совмещается с пустой при сгибании.
### Theory
whole-pattern, mirror, turn
### Explanation
Пустая четвёртая клетка парна второй. Там находится синий квадрат, который сам сохраняется при вертикальном отражении. Нужно поставить синий квадрат.
### Errors
a | Красный круг уже образует крайнюю пару, а пустая клетка не крайняя.
c | Центральная клетка не является парой четвёртой.
d | Совпадения цвета недостаточно: форма должна быть квадратом.
### Figures
[{"id":"view","target":"question","description":"Пять мест ряда: красный круг К, синий квадрат С, треугольник, знак вопроса, красный круг К. Ось проходит через середину треугольника.","shapes":[{"id":"c1","type":"circle","center":[14,50],"radius":6,"color":"red","fill":"red"},{"id":"s","type":"polygon","points":[[26,44],[38,44],[38,56],[26,56]],"color":"blue","fill":"blue"},{"id":"t","type":"polygon","points":[[44,44],[56,44],[50,57]]},{"id":"unknown","type":"label","at":[68,50],"text":"?"},{"id":"c2","type":"circle","center":[86,50],"radius":6,"color":"red","fill":"red"},{"id":"l","type":"line","from":[50,22],"to":[50,78],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"k1","type":"label","at":[14,31],"text":"К"},{"id":"s1","type":"label","at":[32,31],"text":"С"},{"id":"k2","type":"label","at":[86,31],"text":"К"}]}]

## sym-minimum-add | 2
### Skill
complete-two-axes | Находить минимальное дополнение узора для двух осей симметрии
### Question
На клетчатом листе отмечены O и три точки: две клетки левее O, две правее O и две выше O. Других точек нет. Требуется симметрия относительно обеих линий через O: вертикальной и горизонтальной. Какое наименьшее дополнение нужно?
### Options
a | Одна точка выше O
b | По одной точке в каждом углу листа
c | Одна точка на две клетки ниже O
d | Ещё две точки слева и справа
### Answer
c
### Hint
Проверьте отдельно пары для каждой из двух линий.
### Theory
whole-pattern, mirror, turn
### Explanation
Левая и правая точки уже парны по вертикальной оси и лежат на горизонтальной. Верхней не хватает пары по горизонтальной: двух клеток ниже O. Добавления одной такой точки достаточно.
### Errors
a | Новая верхняя точка не даёт нижней пары.
b | Такие точки не восполняют недостающую пару и не являются минимальным дополнением.
d | Пара слева и справа уже есть, а нижняя точка отсутствует.
### Figures
[{"id":"add-q","target":"question","description":"Три точки: слева, справа и сверху от O на одинаковом расстоянии; две оси проходят через O.","shapes":[{"id":"v0","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,20],"to":[20,80]},{"id":"v1","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[30,20],"to":[30,80]},{"id":"v2","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[40,20],"to":[40,80]},{"id":"v3","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[50,20],"to":[50,80]},{"id":"v4","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[60,20],"to":[60,80]},{"id":"v5","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[70,20],"to":[70,80]},{"id":"v6","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[80,20],"to":[80,80]},{"id":"h0","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,20],"to":[80,20]},{"id":"h1","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,30],"to":[80,30]},{"id":"h2","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,40],"to":[80,40]},{"id":"h3","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,50],"to":[80,50]},{"id":"h4","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,60],"to":[80,60]},{"id":"h5","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,70],"to":[80,70]},{"id":"h6","type":"line","color":"muted","dashed":false,"strokeWidth":1,"from":[20,80],"to":[80,80]},{"id":"v","type":"line","color":"red","dashed":true,"strokeWidth":2.5,"from":[50,15],"to":[50,85]},{"id":"h","type":"line","color":"red","dashed":true,"strokeWidth":2.5,"from":[15,50],"to":[85,50]},{"id":"left","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[30,50]},{"id":"right","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[70,50]},{"id":"top","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[50,70]},{"id":"on","type":"label","color":"ink","at":[55,44],"text":"O"}]},{"id":"add-e","target":"explanation","description":"Нижняя точка достраивает верхнюю зеркальную пару; левая и правая уже образуют пару.","shapes":[{"id":"v","type":"line","color":"red","dashed":true,"strokeWidth":2.5,"from":[50,15],"to":[50,85]},{"id":"h","type":"line","color":"red","dashed":true,"strokeWidth":2.5,"from":[15,50],"to":[85,50]},{"id":"left","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[30,50]},{"id":"right","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[70,50]},{"id":"top","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[50,70]},{"id":"bottom","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[50,30]},{"id":"on","type":"label","color":"ink","at":[55,44],"text":"O"}]}]

## sym-both | 3
### Skill
colored-transformations | Дополнять цветной узор для половины оборота и проверять его осевую симметрию
### Question
Узор состоит из четырёх одинаковых кружков по углам квадрата. В метках К означает «красный», С — «синий»; верхний левый кружок красный, верхний правый синий. Нужно раскрасить два нижних так, чтобы узор совпадал после половины оборота. После этого будет ли вертикальная линия через середину его осью симметрии?
### Options
a | Нижний левый красный, нижний правый синий. Ось есть.
b | Нижний левый синий, нижний правый красный. Ось есть.
c | Оба нижних красные. Оси нет.
d | Нижний левый синий, нижний правый красный. Оси нет.
### Answer
d
### Hint
Сначала подберите противоположные пары для поворота, затем отдельно проверьте отражение.
### Theory
whole-pattern, mirror, turn
### Explanation
При половине оборота верхний левый переходит в нижний правый, поэтому тот красный; нижний левый должен быть синим. Вертикальное отражение меняет красный и синий местами. Нижний левый синий, нижний правый красный; вертикальной оси нет.
### Errors
a | Такая раскраска даёт вертикальные одноцветные пары, но нарушает требуемый поворот.
b | Раскраска для поворота верна, но вертикальная ось меняет разные цвета.
c | Нижний левый должен совпасть с верхним правым синим.
### Figures
[{"id":"colors","target":"question","description":"Четыре кружка по углам квадрата: сверху слева красный К, справа синий С; нижние незакрашены со знаком вопроса.","shapes":[{"id":"ul","type":"circle","color":"red","dashed":false,"strokeWidth":2.5,"fill":"red","center":[30,70],"radius":9},{"id":"ur","type":"circle","color":"blue","dashed":false,"strokeWidth":2.5,"fill":"blue","center":[70,70],"radius":9},{"id":"ll","type":"circle","color":"ink","dashed":false,"strokeWidth":2.5,"fill":"none","center":[30,30],"radius":9},{"id":"lr","type":"circle","color":"ink","dashed":false,"strokeWidth":2.5,"fill":"none","center":[70,30],"radius":9},{"id":"red","type":"label","color":"ink","at":[30,90],"text":"К"},{"id":"blue","type":"label","color":"ink","at":[70,90],"text":"С"},{"id":"unknown-l","type":"label","color":"ink","at":[30,30],"text":"?"},{"id":"unknown-r","type":"label","color":"ink","at":[70,30],"text":"?"}]}]

## sym-pattern-pair | 1
### Skill
colored-axis | Проверять ось симметрии узора с учётом цветов
### Question
На рисунке два одинаковых кружка по разные стороны вертикальной линии l. Оба красные, оба на одной высоте и одинаково далеко от l. Совпадёт ли весь узор при сгибе по l?
### Options
a | Нет, одинаковые цвета нарушают симметрию
c | Да, весь узор совпадёт
### Answer
c
### Hint
Проследите контур и цвет каждого кружка.
### Theory
mirror, whole-pattern
### Explanation
Кружки одинаковы по размеру и цвету, их центры на одной высоте и на равных расстояниях от l. При сгибе каждый кружок точно попадёт на другой. Весь узор совпадёт.
### Errors
a | У зеркальных пар должны совпадать не только форма и размер, но и цвет. Одинаковые красные кружки здесь совпадут целиком.
### Figures
[{"id":"view","target":"question","description":"Два одинаковых красных кружка с метками К по разные стороны линии l.","shapes":[{"id":"mirror","type":"line","from":[50,10],"to":[50,90],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"mirror-name","type":"label","at":[56,92],"text":"l"},{"id":"a","type":"circle","center":[25,50],"radius":10,"color":"red","fill":"red"},{"id":"b","type":"reflect","source":"a","axis":[[50,0],[50,100]]},{"id":"ka","type":"label","at":[25,71],"text":"К"},{"id":"kb","type":"label","at":[75,71],"text":"К"}]}]

## sym-letter-axis | 2
### Skill
exact-letter-axis | Находить оси симметрии точного начертания буквы
### Question
Буква Е нарисована тремя равными горизонтальными палочками и одной вертикальной. Средняя палочка ровно посередине; все палочки имеют одинаковую толщину. Какие оси есть у этого точного рисунка?
### Options
a | Только горизонтальная
b | Только вертикальная
c | Горизонтальная и вертикальная
d | Только диагональная
### Answer
a
### Hint
Проверьте, во что переходят верхняя, нижняя и левая палочки.
### Theory
mirror, whole-pattern
### Explanation
Горизонтальное отражение меняет верхнюю и нижнюю палочки местами, среднюю и левую совмещает с ними самими. При вертикальном отражении левая палочка перешла бы вправо, где такой палочки нет. Диагональное тоже не совмещает рисунок. Ось одна — горизонтальная.
### Errors
b | Вертикальное отражение потребовало бы такой же вертикальной палочки справа.
c | Горизонтальная ось есть, но вертикальная нарушает совпадение левой палочки.
d | Диагональное отражение меняет вертикальные и горизонтальные палочки, и весь контур Е не совпадает.
### Figures
[{"id":"view","target":"question","description":"Буква Е, построенная явно из одной вертикальной и трёх одинаковых горизонтальных палочек.","shapes":[{"id":"v","type":"line","from":[30,20],"to":[30,80],"strokeWidth":2.5,"color":"red"},{"id":"top","type":"line","from":[30,80],"to":[70,80],"strokeWidth":2.5},{"id":"middle","type":"line","from":[30,50],"to":[70,50],"strokeWidth":2.5},{"id":"bottom","type":"line","from":[30,20],"to":[70,20],"strokeWidth":2.5}]}]

## sym-shape-axes | 4
### Skill
distinguish-shape-symmetries | Различать осевую и поворотную симметрию заданных фигур
### Question
На рисунке ромб Р, наклонный параллелограмм П и равнобедренный треугольник Т. Ромб не квадрат, параллелограмм не прямоугольник и не ромб. У какой фигуры есть поворотная симметрия на половину оборота, но нет осей симметрии?
### Options
a | У ромба Р
b | У треугольника Т
c | У ромба Р и параллелограмма П
d | У параллелограмма П
### Answer
d
### Hint
Проверяйте поворот и отражение отдельно: одно свойство не гарантирует другое.
### Theory
turn, mirror, whole-pattern
### Explanation
Параллелограмм при половине оборота меняет противоположные стороны и вершины местами и совпадает с собой. Но отражение в нём не совмещает все стороны: он не прямоугольник и не ромб. У ромба оси проходят по диагоналям, а треугольник не совпадает после половины оборота. Подходит только параллелограмм П.
### Errors
a | У ромба есть две диагональные оси, поэтому условие отсутствия осей не выполнено.
b | У равнобедренного треугольника есть ось, но половина оборота не возвращает его на прежнее место.
c | Параллелограмм подходит, но у ромба есть диагональные оси. Поэтому обе фигуры вместе выбирать нельзя.
### Figures
[{"id":"view","target":"question","description":"Три контура с метками: Р — узкий ромб, П — наклонный параллелограмм, Т — равнобедренный треугольник.","shapes":[{"id":"r","type":"polygon","points":[[17,22],[7,50],[17,78],[27,50]]},{"id":"p","type":"polygon","points":[[38,35],[60,35],[69,65],[47,65]]},{"id":"t","type":"polygon","points":[[76,30],[94,30],[85,70]]},{"id":"rn","type":"label","at":[17,12],"text":"Р"},{"id":"pn","type":"label","at":[53,20],"text":"П"},{"id":"tn","type":"label","at":[85,18],"text":"Т"}]}]

## sym-complete-outline | 3
### Skill
complete-contour | Достраивать контур фигуры относительно заданной оси
### Question
Показана левая часть контура узора до линии l. Какую из четырёх частей нужно добавить справа от l, чтобы весь контур имел ось l? Во всех вариантах l находится слева от добавляемой части.
### Options
a | Рисунок 1
b | Рисунок 2
c | Рисунок 3
d | Рисунок 4
### Answer
b
### Hint
Сопоставьте все выступы и расстояния до зеркала, а не только общую высоту.
### Theory
mirror, whole-pattern
### Explanation
Нужно сохранить высоту каждой ступеньки и отложить такое же расстояние вправо от l. Ближние вертикальные участки будут в двух клетках от l, средний выступ — в трёх. Нужен контур с такими же по высоте ступеньками, ближними участками в двух клетках справа и средним выступом в трёх.
### Errors
a | Верхняя и нижняя части имеют неверные расстояния до l: это другой контур.
c | Средний выступ расположен на другой высоте, поэтому его пара слева не совпадёт.
d | Весь добавленный контур отодвинут от оси и не соединится с исходными концами.
### Figures
[{"id":"view","target":"question","description":"Ступенчатая левая часть контура, оба конца на вертикальной l.","shapes":[{"id":"gx-10","type":"line","from":[10,10],"to":[10,90],"color":"muted","strokeWidth":1},{"id":"gy-10","type":"line","from":[10,10],"to":[90,10],"color":"muted","strokeWidth":1},{"id":"gx-20","type":"line","from":[20,10],"to":[20,90],"color":"muted","strokeWidth":1},{"id":"gy-20","type":"line","from":[10,20],"to":[90,20],"color":"muted","strokeWidth":1},{"id":"gx-30","type":"line","from":[30,10],"to":[30,90],"color":"muted","strokeWidth":1},{"id":"gy-30","type":"line","from":[10,30],"to":[90,30],"color":"muted","strokeWidth":1},{"id":"gx-40","type":"line","from":[40,10],"to":[40,90],"color":"muted","strokeWidth":1},{"id":"gy-40","type":"line","from":[10,40],"to":[90,40],"color":"muted","strokeWidth":1},{"id":"gx-50","type":"line","from":[50,10],"to":[50,90],"color":"muted","strokeWidth":1},{"id":"gy-50","type":"line","from":[10,50],"to":[90,50],"color":"muted","strokeWidth":1},{"id":"gx-60","type":"line","from":[60,10],"to":[60,90],"color":"muted","strokeWidth":1},{"id":"gy-60","type":"line","from":[10,60],"to":[90,60],"color":"muted","strokeWidth":1},{"id":"gx-70","type":"line","from":[70,10],"to":[70,90],"color":"muted","strokeWidth":1},{"id":"gy-70","type":"line","from":[10,70],"to":[90,70],"color":"muted","strokeWidth":1},{"id":"gx-80","type":"line","from":[80,10],"to":[80,90],"color":"muted","strokeWidth":1},{"id":"gy-80","type":"line","from":[10,80],"to":[90,80],"color":"muted","strokeWidth":1},{"id":"gx-90","type":"line","from":[90,10],"to":[90,90],"color":"muted","strokeWidth":1},{"id":"gy-90","type":"line","from":[10,90],"to":[90,90],"color":"muted","strokeWidth":1},{"id":"mirror","type":"line","from":[50,10],"to":[50,90],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"mirror-name","type":"label","at":[56,92],"text":"l"},{"id":"left","type":"polyline","points":[[50,20],[30,20],[30,40],[20,40],[20,60],[30,60],[30,80],[50,80]]}]},{"id":"option-0","target":"option:a","description":"Добавляемая ступенчатая часть 1 справа от линии l.","shapes":[{"id":"l","type":"line","from":[50,10],"to":[50,90],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"contour","type":"polyline","points":[[50,20],[60,20],[60,40],[80,40],[80,60],[60,60],[60,80],[50,80]]}]},{"id":"option-1","target":"option:b","description":"Добавляемая ступенчатая часть 2 справа от линии l.","shapes":[{"id":"l","type":"line","from":[50,10],"to":[50,90],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"contour","type":"polyline","points":[[50,20],[70,20],[70,40],[80,40],[80,60],[70,60],[70,80],[50,80]]}]},{"id":"option-2","target":"option:c","description":"Добавляемая ступенчатая часть 3 справа от линии l.","shapes":[{"id":"l","type":"line","from":[50,10],"to":[50,90],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"contour","type":"polyline","points":[[50,20],[70,20],[70,60],[80,60],[80,80],[50,80]]}]},{"id":"option-3","target":"option:d","description":"Добавляемая ступенчатая часть 4 справа от линии l.","shapes":[{"id":"l","type":"line","from":[50,10],"to":[50,90],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"contour","type":"polyline","points":[[60,20],[80,20],[80,40],[90,40],[90,60],[80,60],[80,80],[60,80]]}]}]

## sym-undo-move | 5
### Skill
compare-reverse-transformations | Проверять разные способы обращения отражения и сдвига
### Question
Треугольник сначала отразили в неподвижной вертикальной линии l, затем сдвинули на шесть клеток вправо. Петя предлагает вернуть его так: сдвинуть на шесть клеток влево, затем отразить в l. Лена предлагает повторить исходные действия: отразить в l, затем сдвинуть на шесть клеток вправо. Чей способ гарантированно вернёт любой треугольник на исходное место?
### Options
a | Только способ Пети
b | Только способ Лены
c | Оба способа
d | Ни один из способов
### Answer
c
### Hint
Проверьте оба способа на точке по одну сторону зеркала и на точке по другую. Зеркало всё время остаётся на прежнем месте.
### Theory
composition, mirror
### Explanation
Петя отменяет последний сдвиг и потом отражение: это возвращает каждую точку. Лена тоже права. При повторном отражении первый сдвиг вправо превращается в сдвиг влево на шесть клеток; два отражения в одной линии взаимно отменяются. Последний сдвиг вправо на шесть клеток отменяет оставшийся сдвиг влево. Равносильно можно заметить: отражение и последующий сдвиг поперёк зеркала вместе действуют как отражение в параллельной линии на три клетки правее l; повтор этого отражения возвращает исходную фигуру. Оба способа возвращают любой треугольник.
### Errors
a | Способ Пети верен, но повторная последовательность Лены тоже возвращает фигуру: отражение меняет направление первого сдвига, и два противоположных сдвига отменяются.
b | Способ Лены верен, но Петя тоже правильно отменяет действия в обратном порядке.
d | Каждый из двух способов возвращает любую точку, значит, и весь треугольник. Нельзя отвергать оба.
### Figures
[{"id":"view","target":"question","description":"Исходный неравнобедренный треугольник ABC у вертикальной l на сетке. Последовательность действий дана в тексте.","shapes":[{"id":"gx-10","type":"line","from":[10,10],"to":[10,90],"color":"muted","strokeWidth":1},{"id":"gy-10","type":"line","from":[10,10],"to":[90,10],"color":"muted","strokeWidth":1},{"id":"gx-20","type":"line","from":[20,10],"to":[20,90],"color":"muted","strokeWidth":1},{"id":"gy-20","type":"line","from":[10,20],"to":[90,20],"color":"muted","strokeWidth":1},{"id":"gx-30","type":"line","from":[30,10],"to":[30,90],"color":"muted","strokeWidth":1},{"id":"gy-30","type":"line","from":[10,30],"to":[90,30],"color":"muted","strokeWidth":1},{"id":"gx-40","type":"line","from":[40,10],"to":[40,90],"color":"muted","strokeWidth":1},{"id":"gy-40","type":"line","from":[10,40],"to":[90,40],"color":"muted","strokeWidth":1},{"id":"gx-50","type":"line","from":[50,10],"to":[50,90],"color":"muted","strokeWidth":1},{"id":"gy-50","type":"line","from":[10,50],"to":[90,50],"color":"muted","strokeWidth":1},{"id":"gx-60","type":"line","from":[60,10],"to":[60,90],"color":"muted","strokeWidth":1},{"id":"gy-60","type":"line","from":[10,60],"to":[90,60],"color":"muted","strokeWidth":1},{"id":"gx-70","type":"line","from":[70,10],"to":[70,90],"color":"muted","strokeWidth":1},{"id":"gy-70","type":"line","from":[10,70],"to":[90,70],"color":"muted","strokeWidth":1},{"id":"gx-80","type":"line","from":[80,10],"to":[80,90],"color":"muted","strokeWidth":1},{"id":"gy-80","type":"line","from":[10,80],"to":[90,80],"color":"muted","strokeWidth":1},{"id":"gx-90","type":"line","from":[90,10],"to":[90,90],"color":"muted","strokeWidth":1},{"id":"gy-90","type":"line","from":[10,90],"to":[90,90],"color":"muted","strokeWidth":1},{"id":"mirror","type":"line","from":[50,10],"to":[50,90],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"mirror-name","type":"label","at":[56,92],"text":"l"},{"id":"t","type":"polygon","points":[[20,30],[40,30],[25,70]],"color":"blue","strokeWidth":2.5},{"id":"an","type":"label","at":[18,22],"text":"A"},{"id":"bn","type":"label","at":[42,22],"text":"B"},{"id":"cn","type":"label","at":[25,81],"text":"C"}]}]

## sym-fold-axis-hole | 4
### Skill
folded-holes | Определять число отверстий после разворачивания дважды сложенного листа
### Question
Лист сложили пополам слева направо, затем сверху вниз. Идеальный точечный прокол сделали на последнем горизонтальном сгибе, вдали от вертикального сгиба и краёв. Сколько разных точек прокола будет после разворачивания? Размер прокола считаем нулевым.
### Options
a | 1
b | 2
c | 3
d | 4
### Answer
b
### Hint
Разворачивайте в обратном порядке и проверяйте, появляется ли новое место на каждом сгибе.
### Theory
folds, mirror
### Explanation
При раскрытии горизонтального сгиба точка на нём остаётся на том же месте — второй отдельной точки не возникает. Раскрытие вертикального сгиба даёт зеркальную пару, так как прокол сделан вдали от него. Всего будут две разные точки.
### Errors
a | Точка неподвижна при одном сгибе, но отражение в другом даёт второе место.
c | Три не получается: один сгиб не меняет число мест, другой удваивает его.
d | Четыре было бы при проколе вне обоих сгибов; здесь один из двух шагов не удваивает число разных мест.
### Figures
[{"id":"view","target":"question","description":"Сложенный лист: прокол точно на верхнем горизонтальном сгибе, правее вертикального.","shapes":[{"id":"paper","type":"polygon","points":[[30,20],[80,20],[80,65],[30,65]]},{"id":"v","type":"line","from":[30,20],"to":[30,65],"dashed":true,"strokeWidth":2.5,"color":"red"},{"id":"h","type":"line","from":[30,65],"to":[80,65],"dashed":true,"strokeWidth":2.5,"color":"red"},{"id":"hole","type":"point","at":[60,65]},{"id":"hn","type":"label","at":[60,80],"text":"прокол"}]}]

## sym-orbit-closure | 5
### Skill
close-combined-pattern | Находить минимальное дополнение для отражения и четверти оборота
### Question
На сетке две одинаковые точки: A — на одну клетку вправо и две вверх от O; B — на три клетки вправо от O. Добавляйте только такие же точки. Нужно, чтобы узор совпадал и после четверти оборота вокруг O, и при отражении в вертикальной линии через O. Какое наименьшее число точек надо добавить? Сам O не считается частью узора.
### Options
a | 6
b | 8
c | 10
d | 12
### Answer
c
### Hint
Найдите все обязательные места каждой исходной точки. Новые точки тоже должны удовлетворять обоим требованиям; одинаковые места считайте один раз.
### Theory
mirror, turn, minimal-completion
### Explanation
Повороты A дают четыре места: на одну вправо и две вверх; на две влево и одну вверх; на одну влево и две вниз; на две вправо и одну вниз. Отражение даёт ещё четыре, не совпадающие с ними: расстояния «одна и две» меняются сторонами. Для группы A нужно всего восемь точек, значит добавить семь. Для B нужны четыре места на расстоянии три клетки: справа, сверху, слева, снизу; вертикальное отражение новых мест уже не добавляет. Там надо добавить три. Группы не пересекаются. Минимум — семь плюс три, то есть десять точек.
### Errors
a | Так получится, если замкнуть только повороты каждой точки и не проверить отражения новых мест группы A.
b | Для A и B нужны группы разного размера: восемь и четыре; считать обе по одинаковой схеме нельзя.
d | Двенадцать — общее число точек готового узора, но две точки уже есть; спрашивается число добавляемых.
### Figures
[{"id":"view","target":"question","description":"Сетка с O в середине; A на одну клетку справа и две выше, B на три справа. Вертикаль через O пунктирная.","shapes":[{"id":"gx-10","type":"line","from":[10,10],"to":[10,90],"color":"muted","strokeWidth":1},{"id":"gy-10","type":"line","from":[10,10],"to":[90,10],"color":"muted","strokeWidth":1},{"id":"gx-20","type":"line","from":[20,10],"to":[20,90],"color":"muted","strokeWidth":1},{"id":"gy-20","type":"line","from":[10,20],"to":[90,20],"color":"muted","strokeWidth":1},{"id":"gx-30","type":"line","from":[30,10],"to":[30,90],"color":"muted","strokeWidth":1},{"id":"gy-30","type":"line","from":[10,30],"to":[90,30],"color":"muted","strokeWidth":1},{"id":"gx-40","type":"line","from":[40,10],"to":[40,90],"color":"muted","strokeWidth":1},{"id":"gy-40","type":"line","from":[10,40],"to":[90,40],"color":"muted","strokeWidth":1},{"id":"gx-50","type":"line","from":[50,10],"to":[50,90],"color":"muted","strokeWidth":1},{"id":"gy-50","type":"line","from":[10,50],"to":[90,50],"color":"muted","strokeWidth":1},{"id":"gx-60","type":"line","from":[60,10],"to":[60,90],"color":"muted","strokeWidth":1},{"id":"gy-60","type":"line","from":[10,60],"to":[90,60],"color":"muted","strokeWidth":1},{"id":"gx-70","type":"line","from":[70,10],"to":[70,90],"color":"muted","strokeWidth":1},{"id":"gy-70","type":"line","from":[10,70],"to":[90,70],"color":"muted","strokeWidth":1},{"id":"gx-80","type":"line","from":[80,10],"to":[80,90],"color":"muted","strokeWidth":1},{"id":"gy-80","type":"line","from":[10,80],"to":[90,80],"color":"muted","strokeWidth":1},{"id":"gx-90","type":"line","from":[90,10],"to":[90,90],"color":"muted","strokeWidth":1},{"id":"gy-90","type":"line","from":[10,90],"to":[90,90],"color":"muted","strokeWidth":1},{"id":"mirror","type":"line","from":[50,10],"to":[50,90],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"mirror-name","type":"label","at":[56,92],"text":"l"},{"id":"o","type":"point","at":[50,50]},{"id":"o-name","type":"label","at":[50,59],"text":"O"},{"id":"a","type":"point","at":[60,70]},{"id":"a-name","type":"label","at":[60,79],"text":"A"},{"id":"b","type":"point","at":[80,50]},{"id":"b-name","type":"label","at":[80,59],"text":"B"}]}]

## sym-pattern-reverse | 4
### Skill
distinguish-pattern-invariance | Проверять, какие симметрии сохраняются после изменения узора
### Question
На бумаге четыре одинаковых кружка в углах квадрата. Верхний левый и нижний правый красные, два остальных синие. Оба красных кружка одновременно перекрасили в синий. Как изменилось число осей симметрии узора? Цвет до и после перекраски нужно учитывать.
### Options
a | Было 0, стало 4
b | Было 2, стало 2
c | Было 4, стало 4
d | Было 2, стало 4
### Answer
d
### Hint
Проверьте четыре линии квадрата до изменения, а затем отдельно после него.
### Theory
whole-pattern, mirror, turn
### Explanation
До изменения обе диагонали сохраняли цвета: одна оставляла красные на месте и меняла синие, другая наоборот. Вертикаль и горизонталь меняли разные цвета, поэтому осей было две. После перекраски все четыре кружка синие: подходят обе диагонали, вертикаль и горизонталь. Было две, стало четыре.
### Errors
a | До перекраски уже существовали диагональные оси, поэтому осей было не ноль.
b | После перекраски исчезает различие цветов, мешавшее вертикальной и горизонтальной осям.
c | До перекраски вертикальная и горизонтальная линии переводили красный кружок в синий и не были осями.
### Figures
[{"id":"view","target":"question","description":"Четыре кружка по углам квадрата: красные К по одной диагонали, синие С по другой.","shapes":[{"id":"r","type":"circle","center":[25,75],"radius":7,"color":"red","fill":"red"},{"id":"rr","type":"rotate","source":"r","center":[50,50],"angle":180},{"id":"b","type":"circle","center":[75,75],"radius":7,"color":"blue","fill":"blue"},{"id":"bb","type":"rotate","source":"b","center":[50,50],"angle":180},{"id":"r1","type":"label","at":[25,90],"text":"К"},{"id":"r2","type":"label","at":[75,10],"text":"К"},{"id":"b1","type":"label","at":[75,90],"text":"С"},{"id":"b2","type":"label","at":[25,10],"text":"С"}]}]

# Theory Library
## mirror | Как найти зеркальную пару
### Body
Представьте зеркало, стоящее на клетчатом листе. Точка и её отражение находятся по разные стороны зеркала, но одинаково далеко от него. Если соединить их, зеркало пересечёт этот отрезок посередине и под прямым углом. Так можно проверить пару, даже если рисунок выглядит необычно.

![figure:mirror-pair]

На рисунке A и B — зеркальная пара относительно линии l. Пунктир показывает одинаковое расстояние до зеркала. При вертикальном зеркале точка остаётся в том же ряду, но меняется левая и правая сторона. При горизонтальном зеркале сохраняется место по горизонтали, а верх меняется с низом. Точка прямо на зеркале остаётся на месте: расстояние до него равно нулю.

#### От одной точки к фигуре
Чтобы отразить узор, находят пару для каждой его точки или клетки. Размеры, длины и соседство сохраняются. Но отражение не является обычным сдвигом: у стрелки, буквы или ступеньки может поменяться направление «лево–право».

Например, если клетка стоит на три клетки выше горизонтального зеркала, её пара будет на три клетки ниже в том же столбце. Сначала определите зеркало, затем считайте расстояние поперёк него. При наклонном зеркале считать только строки или только столбцы недостаточно: одинаковым должно быть кратчайшее расстояние до линии.

**Ось симметрии** — такое зеркало, которое совмещает весь узор с ним самим. Равенство двух площадей по сторонам линии ещё не доказывает этого. Проверьте каждую характерную деталь и границу, а не только одну удачно совпавшую точку.

#### Отрезок и окружность
У отрезка сначала находят образы обоих концов и соединяют их. Конец на зеркале остаётся неподвижным; пересечение отрезка с зеркалом не означает, что весь отрезок останется на месте.

Радиус окружности — расстояние от её центра до любого места на круглом контуре. При отражении центр переходит в зеркальное место, а радиус сохраняется, потому что отражение не растягивает рисунок. Так можно построить весь круглый контур, не отражая каждую его точку отдельно.
### Figures
[{"id":"mirror-pair","description":"Точки A и B на одинаковом расстоянии по разные стороны вертикального зеркала l.","shapes":[{"id":"axis","type":"line","color":"red","dashed":false,"strokeWidth":2.5,"from":[50,15],"to":[50,85]},{"id":"a","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[25,55]},{"id":"b","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[75,55.000000000000014]},{"id":"distance","type":"line","color":"ink","dashed":true,"strokeWidth":1.5,"from":[25,55],"to":[75,55]},{"id":"an","type":"label","color":"ink","at":[25,66],"text":"A"},{"id":"bn","type":"label","color":"ink","at":[75,66],"text":"B"},{"id":"ln","type":"label","color":"ink","at":[55,90],"text":"l"}]}]

## turn | Поворот: центр, направление и часть оборота
### Body
При повороте каждая точка движется вокруг одного **центра** и остаётся от него на прежнем расстоянии. Сам центр остаётся неподвижным. Поэтому перед поворотом нужно знать три вещи: центр, направление и величину поворота. Без них команда «поверни» не определяет новый рисунок.

![figure:turn-pair]

На рисунке A поворачивается вокруг O на четверть оборота против часовой стрелки и попадает в B. Пунктирные отрезки OA и OB равны. Конец отрезка нельзя просто сдвинуть вверх: поворачивается его направление, а не только место на листе.

#### Части полного круга
Четверть оборота — один из четырёх одинаковых поворотов, из которых получается полный круг. Половина — два таких поворота. При половине оборота образ лежит напротив исходной точки, а центр — посередине между ними. Если поменять местами центр и движущуюся точку, получится другое место: эти роли не взаимозаменяемы.

Несколько поворотов вокруг одного центра удобно выполнять по очереди, следя за одной меткой. Два поворота на четверть в одну сторону дают половину. Если направления разные, один поворот может отменить другой. Для разных центров это простое сложение частей оборота уже не описывает всё движение.

Фигура имеет поворотную симметрию, когда после указанного поворота совпадает со своим прежним местом. Совпадение одного контура недостаточно, если внутри есть цвет или метка. Проверять надо весь рисунок.
### Figures
[{"id":"turn-pair","description":"Поворот точки A вокруг O на четверть оборота против часовой стрелки приводит к точке B.","shapes":[{"id":"o","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[50,50]},{"id":"a","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[80,50]},{"id":"b","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[50,80]},{"id":"oa","type":"line","color":"ink","dashed":true,"strokeWidth":1.5,"from":[50,50],"to":[80,50]},{"id":"ob","type":"line","color":"ink","dashed":true,"strokeWidth":1.5,"from":[50,50],"to":[50,80]},{"id":"arc","type":"arc","color":"ink","dashed":false,"strokeWidth":1.5,"center":[50,50],"radius":20,"start":0,"end":90},{"id":"on","type":"label","color":"ink","at":[43,43],"text":"O"},{"id":"an","type":"label","color":"ink","at":[86,50],"text":"A"},{"id":"bn","type":"label","color":"ink","at":[50,90],"text":"B"}]}]

## whole-pattern | Симметрия относится ко всему узору
### Body
Когда говорят «рисунок совпал», совпасть должны все важные признаки: контур, положение частей, цвет, отверстия и метки. Пустой квадрат и такой же квадрат с рисунком внутри могут иметь разное число симметрий. Название фигуры или буквы не заменяет проверку её точного начертания.

Удобно выбирать одну заметную деталь и искать, куда она обязана перейти. При отражении ищут зеркальную пару; при половине оборота — противоположное место относительно центра. Если там другая деталь или другой цвет, совпадения нет, даже если внешний контур подошёл.

#### Как достраивать без лишних деталей
Отметьте все места, в которые переходят уже имеющиеся части при каждом требуемом движении. Добавляйте недостающие пары, затем проверьте добавленные детали теми же движениями. Некоторые точки уже лежат на оси или в центре: для них не нужна новая отдельная копия в том же месте. Это помогает найти наименьшее дополнение.

В симметричном ряду сравнивают места на одинаковом расстоянии от середины. Центральный рисунок также должен совпадать с собственным отражением. Если по краям стоят одинаковые картинки, а середина не подходит, весь ряд ещё не симметричен.

Осевая и поворотная симметрия — разные требования. Узор может совпасть после половины оборота, но не после отражения, или наоборот. Если нужны две симметрии, проверяют обе отдельно. Для разноцветного узора переносить только форму без цвета нельзя, когда цвет включён в условие.

На примере ниже контурный квадрат сам по себе симметричен, но единственная метка в одном углу нарушает вертикальную ось. При проверке нельзя отбрасывать детали.

![figure:marked-square]

Для точных многоугольников полезно различать свойства. Ромб имеет четыре равные стороны: его диагонали являются осями, а половина оборота совмещает его с собой. У параллелограмма противоположные стороны параллельны и равны; он совпадает после половины оборота. Если он не прямоугольник и не ромб, осей у него нет. У равнобедренного треугольника две боковые стороны равны, и есть ось через вершину и середину основания, но половина оборота с ним не совпадает. Проверять эти утверждения надо по точному контуру, а не по названию похожей картинки.
### Figures
[{"id":"marked-square","description":"Квадрат, вертикальная линия через середину и одна точка у левого верхнего угла.","shapes":[{"id":"sq","type":"polygon","points":[[20,20],[80,20],[80,80],[20,80]]},{"id":"v","type":"line","from":[50,10],"to":[50,90],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"mark","type":"point","at":[30,70]}]}]

## composition | Два движения: почему важен порядок
### Body
Когда движения выполняются подряд, второе действует на уже полученный рисунок. Удобно следить за одной точкой с меткой: сначала найти первое новое место, затем двигать именно его. Возвращаться ко входной точке для второго шага — значит решать другую задачу.

Два отражения в одном и том же зеркале возвращают исходный рисунок. Первое меняет местами каждую зеркальную пару, второе меняет её обратно. Это верно и для точек на зеркале: они оба раза остаются на месте.

#### Разные зеркала
Для вертикального и горизонтального зеркал через один центр последовательные отражения меняют и левое с правым, и верх с низом. Такой результат совпадает с половиной оборота вокруг их пересечения. Но для других двух пересекающихся зеркал порядок может дать разные повороты. Сначала нарисуйте промежуточное место и проверьте обе последовательности.

Сравнивая отражение и поворот, выбирайте рисунок с несколькими различимыми деталями. Одна стрелка может в обоих случаях смотреть в ту же сторону, но метка сбоку окажется в разных местах. Совпадение одной детали не доказывает одинаковости движений для всего узора.

Полезная проверка — взять точку на одном зеркале. Отражение в нём сначала ничего не меняет, но отражение в другом зеркале может увести точку с первой линии. Поэтому перестановка шагов не обязана сохранять результат. Эти рассуждения используют конкретные движения, а не правило «два действия всегда можно поменять местами».

![figure:two-mirrors]

Здесь A сначала переходит через вертикальную линию в B, а затем через горизонтальную в C. O находится посередине между A и C: оба отражения вместе дают полуповорот. Эта схема относится к двум перпендикулярным зеркалам.

#### Как отменить последовательность
Последнее движение отменяют первым. Если рисунок сначала отразили, затем сдвинули, сначала надо отменить сдвиг, потом выполнить отражение в прежнем зеркале. Проверяйте и место, и ориентацию.

У полуповоротов тоже важно положение центров. Если центр второго полуповорота сдвинуть, конечное место сместится на удвоенное расстояние между старым и новым центром. До центра добавляется одна такая часть пути и после него ещё одна; направление сдвига результата совпадает с направлением переноса второго центра.

#### Как перенести само зеркало
Если сначала отразить весь рисунок в одной линии, затем применить другое зеркало и после этого отразить обратно в первой линии, итог равносилен отражению в перенесённом втором зеркале. Первый и последний шаг меняют положение всей схемы, в том числе наклон второго зеркала. Например, горизонтальное отражение меняет наклон диагонали квадрата на противоположный. Если каждое из трёх использованных отражений сохраняет узор, сохраняет его и получившееся новое зеркало. Это свойство всех точек, а совпадение одной пробной точки служит только иллюстрацией.
### Figures
[{"id":"two-mirrors","description":"Точки A, B и C последовательно в трёх четвертях относительно перпендикулярных линий через O.","shapes":[{"id":"v","type":"line","from":[50,10],"to":[50,90],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"h","type":"line","from":[10,50],"to":[90,50],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"o","type":"point","at":[50,50]},{"id":"on","type":"label","at":[57,44],"text":"O"},{"id":"a","type":"point","at":[25,75]},{"id":"a-name","type":"label","at":[25,84],"text":"A"},{"id":"b","type":"point","at":[75,75]},{"id":"bn","type":"label","at":[75,87],"text":"B"},{"id":"c","type":"point","at":[75,25]},{"id":"cn","type":"label","at":[75,14],"text":"C"},{"id":"ab","type":"arrow","from":[30,75],"to":[70,75],"strokeWidth":2.5},{"id":"bc","type":"arrow","from":[75,70],"to":[75,30],"strokeWidth":2.5}]}]

## folds | Что происходит с отверстиями при разворачивании
### Body
Сгиб можно понимать как зеркало: при разворачивании место в сложенной половине получает отражённую пару. Если прокол сделан через несколько слоёв, нужно проследить, куда попадает каждый слой на полном листе. Счёт слоёв помогает, но совпадения у сгибов требуют отдельной проверки.

Начните с последнего сгиба и разворачивайте лист в обратном порядке. На каждом шаге переносите все полученные отверстия зеркально относительно только что раскрываемой линии. Рисунок на полном листе должен иметь пары по тем сгибам, которые создали эти копии.

#### Когда число удваивается
Если отверстие не лежит на линии раскрываемого сгиба, оно и его отражение занимают разные места. Тогда на этом шаге число разных отверстий удваивается. Если отверстие лежит на сгибе, его отражение совпадает с ним самим: считать две разные точки нельзя. Прокол у края или разрез через границу тоже может требовать другого рассуждения.

Например, после одного обычного сгиба прокол вдали от линии даст зеркальную пару. Чтобы рассмотреть несколько сгибов, нарисуйте места после каждого раскрытия, а не запоминайте отдельное число для любого случая. Условия «вне сгибов» и «внутри листа» нужны именно для различия получающихся мест.

Задача о сгибах проверяет сохранение расстояний и последовательность отражений. Толщина бумаги и размер отверстия обычно несущественны в идеальной схеме; если они могут заставить отверстия сливаться, это должно быть уточнено в условии.

На схеме показан полный лист после разворачивания: четыре места вне сгибов и два места на горизонтальном сгибе. Это две разные ситуации, а не шесть проколов от одного отверстия.

![figure:fold-cases]
### Figures
[{"id":"fold-cases","description":"Лист с двумя перпендикулярными сгибами: четыре кружка вне сгибов и две точки на горизонтальном.","shapes":[{"id":"paper","type":"polygon","points":[[10,10],[90,10],[90,90],[10,90]]},{"id":"v","type":"line","from":[50,10],"to":[50,90],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"h","type":"line","from":[10,50],"to":[90,50],"dashed":true,"color":"red","strokeWidth":2.5},{"id":"hole","type":"circle","center":[27,73],"radius":2},{"id":"h1","type":"reflect","source":"hole","axis":[[50,0],[50,100]]},{"id":"h2","type":"reflect","source":"hole","axis":[[0,50],[100,50]]},{"id":"h3","type":"reflect","source":"h1","axis":[[0,50],[100,50]]},{"id":"a","type":"point","at":[27,50]},{"id":"ar","type":"reflect","source":"a","axis":[[50,0],[50,100]]}]}]

## minimal-completion | Как дополнить узор и не посчитать одну точку дважды
### Body
Если узор должен совпадать после нескольких движений, одной проверки исходных деталей мало. Новая деталь тоже обязана получить все нужные пары. Удобно начать с одной точки, выполнить требуемое движение, затем повторять движения для каждого нового места, пока новых мест не останется.

![figure:four-places]

На схеме точка справа от O после четвертей оборота последовательно переходит вверх, влево и вниз. Четыре места замыкаются: следующий поворот вернёт исходное. Вертикальное зеркало новых мест для такой группы уже не создаёт. Если исходная точка стояла не на горизонтали, не на вертикали и не на диагонали через O, зеркало может добавить другую четвёрку. Это нужно проверить, а не всегда умножать число на два.

#### Почему дополнение минимально
Каждое найденное место обязательно: без него какое-то из требуемых движений не совместит узор с собой. Когда все места добавлены и дальнейшие проверки ничего нового не дают, дополнения достаточно. Поэтому число добавленных деталей равно числу разных обязательных мест минус число уже имеющихся. Одинаковое место нельзя считать дважды, даже если к нему привели разные движения.

Для исправления стрелок полезно разделить клетки на группы, которые переходят друг в друга. В одной группе направления должны согласоваться с поворотом. Можно попробовать четыре направления первой стрелки и посмотреть, сколько остальных удастся сохранить. Центральная клетка требует отдельной проверки: она остаётся на месте, но нарисованная в ней стрелка всё равно меняет направление.

Если требуется ровно одна ось, недостаточно сохранить выбранную. Надо проверить и остальные возможные оси: новое дополнение может создать лишнюю симметрию. Минимальное дополнение, любое допустимое дополнение и дополнение с ровно одной осью — разные требования.
### Figures
[{"id":"four-places","description":"Четыре одинаковые точки справа, сверху, слева и снизу от O; стрелки показывают последовательные четверти оборота.","shapes":[{"id":"o","type":"point","at":[50,50]},{"id":"on","type":"label","at":[58,43],"text":"O"},{"id":"p","type":"point","at":[80,50]},{"id":"p1","type":"rotate","source":"p","center":[50,50],"angle":90},{"id":"p2","type":"rotate","source":"p1","center":[50,50],"angle":90},{"id":"p3","type":"rotate","source":"p2","center":[50,50],"angle":90},{"id":"a","type":"arc","center":[50,50],"radius":22,"start":0,"end":90}]}]
