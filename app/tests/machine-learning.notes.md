# Машинное обучение — заметки к банку

**Состояние:** PARTIAL, практика уровней 1–4; полный диапазон адаптивного банка по инструкции 6.4 не подтверждён.

## Параметры и границы

Банк [machine-learning-ru.md](machine-learning-ru.md): предмет «Компьютер», тема «Машинное обучение», подготовка «Эксперт», язык ru. Язык и пять подтем сохранены из предоставленного владельцем файла. Владелец разрешил критическую проверку, непосредственные исправления и включение в HTML. Исходного соглашения о проектировании и пилотных лестницах в переданном материале нет; оно не восстанавливается задним числом. Проверка выполнена в режиме Improve по [CARDS_INSTRUCTION](../../docs/lib/CARDS_INSTRUCTION.md), а не как слепая экспертиза Appendix C.

Состав: 111 карточек, 5 подтем, 36 статей, 70 навыков. Это обзор классического обучения по таблицам и базовых нейронных сетей для практикующего специалиста. Подробные RL, причинный анализ, вероятностные графические модели, продвинутая статистическая теория, распределённое обучение и современные архитектуры генеративных моделей не покрыты. Правильный выбор в карточке не доказывает практическое владение алгоритмом.

Предпосылки: школьная алгебра и вероятность, производная и правило цепочки, векторы/матрицы, основы Python. В задачах про ансамбли нужны дисперсия и ковариация, в статистическом отборе — нормальное распределение. Ошибка может относиться к этим предпосылкам, а не к основному навыку.

## Исправления и проверка

В TASK_017 исправлены 43 границы координат у осей рисунков: исходный файл отвергался парсером на строке 60. Уточнены условия утечек, кодирования, оптимизации и режимов сети; исправлены порог стоимости, выводы из RMSE, AP/PR-AUC, изотоническая калибровка, L2/weight decay, свойства бустинга и границы причинных выводов. Изменены 84 карточки относительно разбираемого исходника и 14 статей. В 29 карточках пересмотрена сложность; ключи ответов сохранены. В 21 карточке ослаблены либо удалены раскрывающие ответ подсказки.

У правильного варианта была уникальная максимальная длина в 66 из 111 карточек; после сокращения избыточных объяснений в вариантах — 12 из 111. Это проверка формального сигнала, не измерение угадываемости. Остальные дистракторы не следует считать эмпирически валидированными. Первые определения, предметные численные выводы и входящие связи изменённых статей перепроверены; исчерпывающая независимая экспертиза всех разборов ошибок не проводилась.

[REPORT_017](../../docs/reports/REPORT_017_00_machine_learning_review.md) содержит свидетельства сборки, тестов, браузерных проверок и пределы приёмки.

## Сложность

План распределения до генерации UNKNOWN. В исходном файле уровни 1–5: 25 / 30 / 28 / 18 / 10. После Improve: 25 / 34 / 37 / 15 / 0. Это экспертные оценки по видимым вариантам, не статистическая калибровка.

| Подтема | Карточек | Уровни 1 / 2 / 3 / 4 / 5 |
| --- | --- | --- |
| Постановка задачи и данные | 20 | 5 / 7 / 6 / 2 / 0 |
| Классические модели | 22 | 6 / 5 / 6 / 5 / 0 |
| Обучение и обобщение | 23 | 5 / 8 / 7 / 3 / 0 |
| Оценка качества моделей | 22 | 5 / 5 / 10 / 2 / 0 |
| Нейронные сети | 24 | 4 / 9 / 8 / 3 / 0 |

В каждой подтеме отсутствует подтверждённый верхний якорь уровня 5. По §3.5 банк **не проходит обязательную проверку полного диапазона** и не готов как полный адаптивный тест. Добавление в каталог означает техническую доступность практики. Следующий этап — разработать и отдельно проверить действительно сложные короткие задачи и переход 4→5, сохранив нижний понятийный вход.

Ниже — ретроспективные ориентиры 1→4, не утверждение о предварительном пилоте.

| Подтема | Ориентиры 1 → 2 → 3 → 4 | Чем отличаются переходы |
| --- | --- | --- |
| Данные | data-task-regression → data-final-test → data-select-before-cv → data-prior-correction | Тип ответа → роли выборок → обнаружение утечки в конвейере → пересчёт шансов при смене долей; последний переход требует вероятности |
| Модели | models-logreg-output → models-pca-direction → models-kmeans-rings → models-stumps-additive | Смысл выхода → геометрическое свойство → ограничение метода → ограничение суммы функций; различаются также базовые методы |
| Обучение | tr-overfit-def → tr-gd-step → tr-nested-cv → tr-ensemble-correlation | Термин → прямой шаг → разделение отбора и оценки → ковариационный предел ансамбля; верх требует статистики |
| Оценка | ev-precision-def → ev-precision-recall-calc → ev-auc-monotone → ev-prevalence-estimate | Определение → расчёт → отделение ранжирования от порога → обратная задача при сдвиге долей |
| Сети | nn-backprop-role → nn-conv-output → nn-symmetric-init → nn-gradcheck-kink | Назначение алгоритма → размер окна → сохранение симметрии → граница численного диагностического опыта |

У типичного специалиста часть уровня 3 может решаться привычным правилом; это пограничная экспертная оценка. У сильного специалиста верхние карточки, вероятно, не дают достаточного вызова. Этот прогноз не является симуляцией пользователей. Уровень 1 сохраняет доступные вопросы о целях, алгоритмах и выходах.

Изменения сложности: data-oversample-cv 4→3; data-target-encoding 4→3; data-rolling-centered 4→2; data-prior-correction 5→4; data-point-in-time 5→4; models-correlated-importance 5→4; models-stumps-additive 5→4; tr-l2-effect 2→3; tr-l1-sparsity 3→2; tr-log-loss 3→2; tr-random-search 3→2; tr-nested-cv 4→3; tr-val-loss-vs-accuracy 4→3; tr-gd-condition 4→3; tr-ensemble-correlation 5→4; tr-winners-curse 5→4; ev-rmse-mae 2→3; ev-paired-comparison 4→3; ev-calibrated-useless 4→3; ev-segment-paradox 5→3; ev-prevalence-estimate 5→4; nn-backprop-chain 3→2; nn-receptive-field 3→2; nn-dead-relu 4→3; nn-overfit-batch 4→3; nn-batchnorm-small 4→3; nn-softmax-grad 4→3; nn-random-labels 5→4; nn-gradcheck-kink 5→4.

## Карта навыков, карточек и статей

Ниже приведены фактические связи из текущего файла. Число в скобках — сложность. Ошибка служит основанием проверить указанное действие и его предпосылки; она не устанавливает причину затруднения. Для каждого варианта возможный ошибочный ход описан в Errors соответствующей карточки. Все 36 статей используются; Skill и статья решают разные задачи, соответствие не обязано быть один к одному.

| Skill и проверяемое действие | Карточки (сложность) | Статьи |
| --- | --- | --- |
| task-type: Определять тип задачи обучения по тому, что нужно предсказать | data-task-regression (1) | ml-task-types |
| supervised-vs-unsupervised: Различать обучение с учителем и без учителя по наличию известных ответов | data-task-clustering (1) | ml-task-types |
| feature-target: Отличать целевую переменную от признаков в постановке задачи | data-target-column (1) | ml-task-types |
| split-roles: Определять назначение обучающей, валидационной и тестовой выборок | data-test-purpose (1), data-final-test (2) | data-splits |
| categorical-encoding: Выбирать кодирование категориального признака с учётом наличия или отсутствия порядка | data-one-hot (1), data-ordinal-codes (2) | feature-preprocessing, linear-models |
| feature-scaling: Предсказывать влияние разных масштабов признаков на модели, использующие расстояния или штрафы | data-scaling-knn (2) | feature-preprocessing, knn |
| time-split: Выбирать разбиение данных, соответствующее тому, как модель будет применяться во времени | data-time-split (2) | data-splits |
| class-imbalance: Выбирать способ учёта дисбаланса классов при обучении и оценке | data-class-weights (2) | class-imbalance |
| stratified-split: Сохранять долю классов при разбиении небольшой выборки | data-stratify (2) | data-splits, class-imbalance |
| preprocessing-leakage: Обнаруживать утечку, когда шаги подготовки данных обучаются вне контура проверки | data-select-before-cv (3), data-oversample-cv (3), data-target-encoding (3) | data-leakage, cross-validation, class-imbalance, feature-preprocessing |
| target-leakage: Распознавать признак, содержащий сведения, недоступные в момент предсказания | data-target-leak (3), data-rolling-centered (2), data-point-in-time (4) | data-leakage, distribution-shift |
| group-split: Выбирать групповое разбиение, когда объекты одной группы зависимы | data-group-split (3) | data-splits, data-leakage |
| missing-values: Обрабатывать пропуски с учётом того, несёт ли сам факт пропуска информацию | data-missing-informative (3) | feature-preprocessing |
| prior-correction: Пересчитывать вероятности модели при изменении доли классов между обучением и применением | data-prior-correction (4) | class-imbalance, calibration |
| knn-predict: Получать предсказание метода k ближайших соседей по расположению соседей | models-knn-vote (1) | knn |
| tree-predict: Проходить дерево решений от корня до листа для конкретного объекта | models-tree-predict (1) | decision-trees |
| logreg-output: Интерпретировать выход логистической регрессии как оценку вероятности класса | models-logreg-output (1) | linear-models |
| kmeans-mechanism: Объяснять работу метода k-средних и его предположения о форме кластеров | models-kmeans-k (1), models-kmeans-rings (3) | kmeans |
| ensemble-types: Различать бэггинг, случайный лес и бустинг по способу построения ансамбля | models-forest-what (1), models-boosting-sequential (2) | ensembles |
| linear-coef: Интерпретировать коэффициент линейной модели как изменение прогноза при прочих равных | models-linear-coef (1) | linear-models |
| boundary-shape: Узнавать модель по форме её границы решений | models-tree-boundary (2) | decision-trees, linear-models |
| knn-k-tradeoff: Предсказывать влияние числа соседей k на гибкость модели и ошибку | models-knn-k1 (2) | knn |
| pca-mechanism: Объяснять, какие направления находит метод главных компонент и от чего они зависят | models-pca-direction (2), models-pca-scaling (3) | pca, feature-preprocessing |
| linear-separability: Определять, может ли модель с данной формой границы разделить классы | models-xor (2) | linear-models, decision-trees |
| svm-margin: Объяснять, какие объекты определяют решение метода опорных векторов | models-svm-support (3) | svm-margin |
| model-extrapolation: Предсказывать поведение модели за пределами диапазона обучающих данных | models-tree-extrapolate (3) | decision-trees, ensembles |
| ensemble-overfit: Предсказывать, как размер ансамбля влияет на переобучение в бэггинге и бустинге | models-forest-vs-boosting-trees (3) | ensembles, overfitting |
| curse-of-dimensionality: Объяснять, почему в пространстве многих признаков расстояния теряют различающую силу | models-knn-dimension (3) | knn |
| naive-bayes-independence: Предсказывать последствия нарушения допущения наивного Байеса о независимости признаков | models-nb-duplicate (4) | naive-bayes |
| logreg-separable: Предсказывать поведение логистической регрессии без регуляризации на линейно разделимых данных | models-logreg-separable (4) | linear-models, loss-functions |
| feature-importance: Выбирать надёжный способ оценки важности признаков и учитывать его искажения | models-mdi-bias (4), models-correlated-importance (4) | feature-importance, decision-trees |
| model-capacity: Определять, какие зависимости способна выразить модель данного вида | models-stumps-additive (4) | ensembles, decision-trees |
| fit-diagnosis: Диагностировать переобучение и недообучение по ошибкам на обучающих и проверочных данных | tr-overfit-def (1), tr-underfit (2) | overfitting |
| learning-rate: Связывать скорость обучения с поведением функции потерь при градиентном спуске | tr-lr-too-large (1) | gradient-descent |
| loss-role: Объяснять роль функции потерь в обучении модели | tr-loss-purpose (1) | loss-functions |
| param-vs-hyperparam: Отличать параметры, подбираемые обучением, от гиперпараметров, задаваемых до него | tr-hyperparam (1) | hyperparameter-search |
| training-loop: Различать эпоху, итерацию и мини-батч в обучении градиентным спуском | tr-epoch (1) | gradient-descent |
| cv-mechanics: Описывать устройство k-блочной кросс-валидации и то, что она оценивает | tr-kfold (2) | cross-validation |
| regularization-effect: Предсказывать, как регуляризация L1 и L2 меняет веса модели | tr-l2-effect (3), tr-l1-sparsity (2), tr-l2-unscaled (4) | regularization, feature-preprocessing |
| early-stopping: Выбирать момент остановки обучения по кривой ошибки на проверочных данных | tr-early-stopping (2) | overfitting, regularization |
| loss-choice: Выбирать функцию потерь с учётом выбросов и смысла ошибки | tr-mse-outlier (2) | loss-functions |
| gradient-step: Выполнять шаг градиентного спуска по известному градиенту | tr-gd-step (2) | gradient-descent |
| learning-curves: Делать выводы о пользе дополнительных данных по кривым обучения | tr-learning-curve (3) | overfitting |
| bias-variance: Определять, как гиперпараметр сдвигает баланс смещения и разброса | tr-knn-bias-variance (3) | overfitting |
| log-loss: Вычислять и интерпретировать логарифмическую потерю для отдельных предсказаний | tr-log-loss (2), tr-val-loss-vs-accuracy (3) | loss-functions, calibration |
| gd-conditioning: Объяснять влияние масштабов признаков и обусловленности на сходимость градиентного спуска | tr-scaling-gd (3), tr-gd-condition (3) | gradient-descent, feature-preprocessing |
| hyperparameter-search: Выбирать стратегию поиска гиперпараметров и честно оценивать результат отбора | tr-random-search (2), tr-nested-cv (3), tr-winners-curse (4) | hyperparameter-search, cross-validation |
| ensemble-variance: Оценивать, насколько усреднение моделей снижает разброс при коррелированных ошибках | tr-ensemble-correlation (4) | ensembles, overfitting |
| confusion-matrix: Читать матрицу ошибок и находить в ней виды ошибок | ev-confusion-fn (1) | confusion-matrix |
| precision-recall: Различать точность и полноту и выбирать между ними по цене ошибок | ev-precision-def (1), ev-recall-screening (1), ev-precision-recall-calc (2), ev-f1-calc (2) | confusion-matrix |
| regression-metrics: Вычислять и интерпретировать метрики качества регрессии | ev-mae-calc (1), ev-r2-meaning (2), ev-rmse-mae (3) | regression-metrics |
| roc-auc: Интерпретировать ROC-кривую и площадь под ней как качество ранжирования | ev-auc-random (1), ev-auc-pairs (3), ev-auc-monotone (3) | roc-pr, threshold-choice |
| threshold-choice: Предсказывать, как порог решения меняет ошибки и метрики классификатора | ev-threshold-recall (2), ev-threshold-cost (3) | threshold-choice, confusion-matrix |
| metric-choice: Выбирать метрику качества, соответствующую цели и структуре данных | ev-accuracy-imbalance (2), ev-roc-vs-pr (3) | confusion-matrix, class-imbalance, roc-pr |
| calibration: Читать диаграмму калибровки и отличать калибровку от различающей силы | ev-calibration-diagram (3), ev-calibrated-useless (3) | calibration, roc-pr |
| distribution-shift: Распознавать вид сдвига распределения и его последствия для модели | ev-shift-type (3), ev-label-shift-precision (4), ev-prevalence-estimate (4) | distribution-shift, confusion-matrix |
| metric-uncertainty: Оценивать, достаточно ли данных, чтобы различие метрик было значимым | ev-paired-comparison (3) | metric-uncertainty |
| metric-aggregation: Определять, как метрики подгрупп складываются в общую метрику | ev-segment-paradox (3) | metric-uncertainty |
| neuron-compute: Вычислять выход нейрона по весам, сдвигу и функции активации | nn-neuron-compute (1) | neuron-mlp |
| softmax: Вычислять и интерпретировать выход функции softmax | nn-softmax-sum (1), nn-softmax-calc (2), nn-softmax-grad (3) | softmax-cross-entropy |
| nn-regularization: Объяснять, как dropout, нормализация и аугментация действуют при обучении и применении сети | nn-dropout-def (1), nn-eval-mode (3), nn-augmentation-label (3), nn-batchnorm-small (3) | nn-regularization |
| backprop: Применять правило цепочки для вычисления градиентов в вычислительном графе | nn-backprop-role (1), nn-backprop-chain (2) | backprop |
| nn-param-count: Подсчитывать число параметров слоёв нейронной сети | nn-param-count (2) | neuron-mlp |
| activation-role: Объяснять, зачем нужны нелинейные функции активации и чем они различаются | nn-why-nonlinearity (2), nn-sigmoid-saturation (2) | activation-functions |
| cnn-shapes: Вычислять размеры выходов и число параметров свёрточных слоёв | nn-conv-output (2), nn-conv-params (2), nn-receptive-field (2) | cnn |
| embeddings: Объяснять назначение слоя эмбеддингов для категориальных входов | nn-embedding (2) | embeddings |
| gradient-flow: Объяснять затухание и взрыв градиентов и способы их предотвратить | nn-vanishing (3), nn-dead-relu (3), nn-residual (4) | vanishing-gradients, activation-functions |
| initialization: Объяснять, почему важны случайная инициализация весов и её масштаб | nn-symmetric-init (3) | vanishing-gradients |
| nn-debugging: Проверять работоспособность обучения сети простыми контрольными экспериментами | nn-overfit-batch (3), nn-gradcheck-kink (4) | nn-debugging, backprop |
| generalization-capacity: Отличать способность модели запоминать данные от её способности обобщать | nn-random-labels (4) | overfitting, nn-regularization |

## Источники предметных уточнений

Проверены 2026-12-07. Ссылки относятся к содержательным утверждениям; номера текущих релизов библиотек не являются проверенными версиями примеров кода банка. Математические расчёты дополнительно выполнены средствами Node; [численные свидетельства](../../docs/reports/assets/task-017/numerical-checks.json).

- [scikit-learn: AP](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.average_precision_score.html): AP и трапецеидальная площадь под PR-кривой различаются.
- [scikit-learn: калибровка](https://scikit-learn.org/stable/modules/calibration.html): изотоническое преобразование может создавать ничьи и менять ROC-AUC.
- [TargetEncoder](https://scikit-learn.org/stable/modules/generated/sklearn.preprocessing.TargetEncoder.html): cross-fitting обучающих кодов и обработка неизвестных категорий.
- [Перестановочная важность](https://scikit-learn.org/stable/modules/permutation_importance.html): зависимость от конкретной модели и метрики; [коррелированные признаки](https://scikit-learn.org/stable/auto_examples/inspection/plot_permutation_importance_multicollinear.html): малая индивидуальная важность возможна, но не гарантирована для любой модели.
- [PyTorch: autograd и режимы](https://docs.pytorch.org/docs/stable/notes/autograd.html), [BatchNorm](https://docs.pytorch.org/docs/stable/generated/torch.nn.BatchNorm2d.html): eval и no_grad независимы; нормализация может учитывать пространственные позиции и настройку накопления статистик.
- [Loshchilov и Hutter, Decoupled Weight Decay](https://arxiv.org/abs/1711.05101): L2 и weight decay не эквивалентны для адаптивных оптимизаторов.
- [Bergstra и Bengio, Random Search](https://www.jmlr.org/papers/v13/bergstra12a.html): поиск в пространстве с немногими важными гиперпараметрами.

## Статус проверки

Полный v6-разбор и сборка доступны; результат — [HTML](../flashcards.html). Авторские проверки конечного HTML выполняются в preview Chromium/Electron. Полный визуальный осмотр каждой фигуры, отдельная слепая предметная рецензия после исправлений, независимая приёмка, эмпирические ответы пользователей и калибровка NOT_VERIFIED. Примеры scikit-learn/PyTorch анализировались по смыслу; соответствующие Python-библиотеки в этой среде не запускались. Нативные file://, физические клавиши, звук и сохранение файла не проверялись.
