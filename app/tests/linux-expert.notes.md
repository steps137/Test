# Работа с Linux · Эксперт — заметки ru/en

Статус: **66 карточек, ru/en; независимая предметная проверка выполнена, фактические замечания исправлены и адресно перепроверены. Банк ограниченного назначения: полный адаптивный диапазон 1–5 — NOT_ESTABLISHED.**

История: v1 — 51 карточка, 27 статей. v2 (по согласию Сергея) — +15 карточек на тонкие уровни: по одной L1 и L5 в каждой подтеме, L2 в systemd, L4 в сети и таймер systemd (новое умение sd-timers), новая статья systemd-timers, дополнения в 9 статьях. Исходная версия автора сохранена побайтно в [свидетельствах](../../docs/reports/assets/task-008/linux-original-ru.md); исходные наблюдения автора ниже не считаются опытами текущей Windows-сессии.

## 1. Параметры и допущения

- Предмет «Компьютер», тема «Работа с Linux», уровень «Эксперт» — как в задании. Формат `adaptive-cards-v6`, test-id `linux-expert`.
- Языки: [ru](linux-expert-ru.md), [en](linux-expert-en.md). Одна заметка сопровождает обе версии; каталоговые subject/topic/education_level сохраняются по инструкции.
- **Аудитория (допущение, Сергей не возражал):** практикующий системный администратор, DevOps/SRE или бэкенд-разработчик, ежедневно работающий с Linux-серверами. Не разработчик ядра.
- **Среда (допущение):** современные дистрибутивы семейств Debian/Ubuntu и RHEL, systemd, bash 5, GNU coreutils/grep/sed/gawk, util-linux, iproute2, OpenSSH. Где ответ зависит от среды, условие это оговаривает (например, «systemd-resolved не используется», «bash 5, параметры по умолчанию»).
- Предпочтение устойчивым механизмам (ядро, bash, права, systemd), а не редким флагам.

## 2. Согласованная структура (Сергей, 2026-12-06)

Шесть основных адаптивных подтем: первые две подтемы предложения слиты, управление пакетами исключено.

| ID | Подтема | Границы |
|---|---|---|
| `shell` | Командная строка: bash и обработка текста | потоки и перенаправления, раскрытия и кавычки, коды возврата и set -e, подоболочки, grep/cut/awk/sort/uniq, find/xargs |
| `files` | Файлы, файловые системы и хранилище | FHS и /proc, inode и ссылки, открытые файлы, диагностика места |
| `perms` | Пользователи, права и безопасность | rwx и umask, права каталогов, setuid/sticky, sudo, capabilities, группы процесса, ACL |
| `processes` | Процессы, сигналы и ресурсы | сигналы, fork/exec/wait, зомби, load average, память, OOM, PID 1 в пространстве имён |
| `systemd` | Загрузка, службы systemd и журналы | start/enable, daemon-reload, drop-in, Restart=, cgroup и KillMode, зависимости, journald |
| `network` | Сеть и удалённый доступ | ip addr/route, сокеты, iptables, NSS и DNS, SSH-ключи и туннели, MTU |

**Исключено:** управление пакетами (apt/dnf), разработка ядра, графическое окружение, Kubernetes и облака, системы управления конфигурацией, глубокое профилирование (perf/eBPF), SELinux/AppArmor в деталях, LVM/RAID, синтаксис nftables (фильтрация показана на iptables как наиболее узнаваемом). cron и sed как самостоятельный инструмент не покрыты; таймеры systemd добавлены в v2 одной карточкой.

## 3. Объём и распределение

66 карточек, 28 статей, 30 умений после выделения fs-offset-allocation. Ключи: a 13, b 17, c 19, d 17. У 65 карточек 4 варианта, у `free-available` — 3: убедительного четвёртого дистрактора, отличного от ключа по существу, а не на 0,5 ГиБ, не нашлось.

| Подтема | L1 | L2 | L3 | L4 | L5 | Всего |
|---|---|---|---|---|---|---|
| shell | 2 | 2 | 4 | 2 | 2 | 12 |
| files | 2 | 2 | 2 | 2 | 2 | 10 |
| perms | 2 | 2 | 3 | 2 | 2 | 11 |
| processes | 2 | 2 | 2 | 2 | 2 | 10 |
| systemd | 2 | 2 | 4 | 2 | 2 | 12 |
| network | 2 | 2 | 3 | 2 | 2 | 11 |

Каждый уровень каждой подтемы теперь имеет минимум две карточки. Для частых повторных сессий запас всё ещё скромный; следующий резерв — третьи карточки на L1, L2 и L5.

## 4. Карта покрытия (умение → карточки (сложность) → статьи → что может означать ошибка)

| Умение | Карточки | Статьи | Возможная причина ошибки |
|---|---|---|---|
| sh-streams | stdout-redirect(1), pipe-basic(1), redirect-order(3) | streams-redirection | смешение потоков 1 и 2; «2>&1» как постоянная связь |
| sh-expansion | word-splitting(2), empty-test(5) | shell-expansion | незнание разбиения на слова |
| sh-exit-status | pipefail(3), errexit-function(5) | exit-status-errexit | код конвейера; set -e как полная защита |
| sh-subshell | pipe-subshell(4) | subshells-environment | конвейер считается выполняемым в текущей оболочке |
| txt-pipeline | grep-count(2), cut-vs-awk(3), uniq-adjacent(3) | text-pipelines | разные понятия «поля» и «повтора» у утилит |
| txt-filenames | find-print0(4) | safe-filenames | имена как строки текста |
| fs-layout | etc-config(1), proc-virtual(2) | fhs-layout | роли каталогов; /proc как данные на диске |
| fs-links | hardlink-rm(2), symlink-relative(3) | inode-links | жёсткая и символическая ссылка; разрешение относительной цели |
| fs-open-files | deleted-open(4), mv-open-log(4) | open-files-inode, disk-space-diagnosis | дескриптор связан с именем, а не с inode |
| fs-offset-allocation | copytruncate-sparse(5) | open-files-inode | сохранение смещения открытого описания, отсутствие O_APPEND и разница логического размера/выделенных блоков |
| fs-space | df-basic(1), inode-exhaust(3), hidden-under-mount(5) | disk-space-diagnosis | ENOSPC только про блоки; модель df/du |
| pm-basic | rwx-read(1), chmod-x(1), umask-new(2) | unix-permissions | порядок троек; umask как итоговые права |
| pm-dir | dir-x-no-r(3), delete-readonly(3) | dir-permissions | права каталога как у файла |
| pm-special | setuid-script(4) | special-bits | setuid переносится на скрипты |
| pm-delegation | sudo-redirect(2), capabilities(3) | privilege-delegation, streams-redirection | какому процессу выданы права; setuid вместо узкой привилегии |
| pm-credentials | group-relogin(4) | privilege-delegation | права по /etc/group, а не по процессу |
| pm-acl | acl-mask(5), default-acl-umask(5) | posix-acl, unix-permissions | средняя тройка при ACL — это маска; umask против ACL по умолчанию |
| pr-signals | kill-default(1), sighup-ssh(3), pid1-signal(5), sigpipe-pipefail(5) | signals, process-lifecycle, exit-status-errexit | источники сигналов; особый статус PID 1; код 141 и pipefail |
| pr-lifecycle | ps-list(1), zombie(2), exec-builtin(3) | process-lifecycle | fork/exec/wait; смысл зомби |
| pr-resources | free-available(2), loadavg-d-state(4), oom-victim(4) | memory-and-load | load = CPU; free = доступно; OOM бьёт виновника |
| sd-units | enable-vs-start(1), daemon-reload(2), mask-unit(2), dropin-execstart(4) | systemd-units | состояние и включённость; disable против mask; наложение drop-in |
| sd-lifecycle | restart-on-failure(3), cgroup-kill(3), simple-daemonize(5) | systemd-lifecycle, process-lifecycle | чистое завершение; отслеживание по cgroup; Type= и основной процесс |
| sd-journal | journal-unit(1), journal-volatile(3) | journald | Storage=auto и наличие каталога |
| sd-deps | wants-after(4), requires-no-after(5) | systemd-dependencies | требование ≠ порядок |
| sd-timers | timer-persistent(3) | systemd-timers | таймер не помнит пропущенные запуски без Persistent= |
| nw-config | ip-addr(1), route-lpm(2) | ip-routing | подкоманды ip; правило самого длинного префикса |
| nw-sockets | listen-loopback(2), firewall-order(3), dual-stack(4) | sockets-filtering | адрес привязки; первое совпадение правил; IPv4 через сокет [::] |
| nw-dns | hosts-file(1), dig-vs-hosts(3) | name-resolution | dig как «то же, что приложение» |
| nw-ssh | ssh-strictmodes(3), ssh-local-forward(4) | ssh-access | смысл StrictModes; сторона, разрешающая цель -L |
| nw-path | pmtu-blackhole(5), rp-filter(5) | path-mtu, ip-routing | связь «большие пакеты — ICMP — MTU»; проверка обратного пути при асимметрии |

Неиспользованных статей нет; у каждой 1–5 входящих ссылок. streams-redirection используется и в perms (sudo-redirect) — сознательная межподтемная связь. В TASK_008 заменены прямые примеры для word-splitting/empty-test, umask-new/acl-mask и текстовых конвейеров. Теория по-прежнему обучает общим механизмам; позднее знакомство с ней может помогать последующим карточкам. Поэтому статус independent в приложении означает только отсутствие подсказки до ответа, а не отсутствие любого прежнего обучения. Пара hosts-file/dig-vs-hosts сохранена как базовое понятие и применение NSS, с этим ограничением интерпретации результата.

## 5. Лестницы сложности и переходы

| Подтема | L1 | L2 | L3 | L4 | L5 |
|---|---|---|---|---|---|
| shell | stdout-redirect | word-splitting | redirect-order | pipe-subshell | errexit-function |
| files | etc-config | hardlink-rm | symlink-relative | deleted-open | hidden-under-mount |
| perms | rwx-read | umask-new | dir-x-no-r | setuid-script | acl-mask |
| processes | kill-default | zombie | exec-builtin | loadavg-d-state | pid1-signal |
| systemd | enable-vs-start | daemon-reload | restart-on-failure | wants-after | requires-no-after |
| network | ip-addr | route-lpm | dig-vs-hosts | ssh-local-forward | pmtu-blackhole |

Числовая представленность авторских уровней 1–5 подтверждается парсером, но не доказывает широту динамического диапазона. При слепой проверке независимый критик оценил 17/34/13/2/0 карточек уровнями 1/2/3/4/5. Эти суждения не являются эмпирической калибровкой и не заменяют авторские уровни автоматически.

Критик не подтвердил достаточное обоснование верхних якорей для опытных администраторов. В частности:

- shell: от потоков к раскрытиям есть переход от узнавания к применению; redirect-order требует проследить состояние дескрипторов; pipe-subshell добавляет модель отдельного процесса; errexit-function — контекст подавления errexit. Последний сложнее, но уровень 5 с данными вариантами не установлен.
- files: hardlink-rm применяет модель времени жизни; symlink-relative использует другую предпосылку разрешения пути; deleted-open соединяет unlink и измерение места; hidden-under-mount предлагает готовую диагностическую технику. Смена предпосылки сама по себе не доказывает рост до 5.
- perms: umask добавляет побитовое применение; dir-x-no-r проверяет базовую семантику каталогов; setuid-script — документированное исключение, а не обязательно более глубокое рассуждение; acl-mask требует отдельной модели ACL. Нужно отделить незнание ACL от сложности вывода.
- processes: kill-default и zombie в основном узнавание; exec-builtin — применение модели замены процесса; loadavg-d-state явно даёт D/NFS; pid1-signal требует специальной предпосылки, но не устанавливает сильный верхний вызов с текущими альтернативами.
- systemd: enable/start и daemon-reload различают действия и кэш менеджера; код 0 в Restart прост; Wants/After и Requires/After требуют разделения двух отношений. Текущие варианты не обосновывают полный диапазон до 5.
- network: route-lpm применяет префиксы; NSS и сторона SSH требуют иных базовых моделей; PMTU соединяет симптомы, но альтернативы заметно ослаблены. Ширина предпосылок не равна глубине 4–5.

**Итог:** банк пригоден как ограниченная практика и диагностический материал. Полная приёмка адаптивного диапазона 1–5 остаётся NOT_ESTABLISHED до содержательной переработки верхних задач и независимой проверки соседних переходов. Новые карточки, расширение тем и эмпирическая калибровка в TASK_008 не выполнялись; формальные метки не растягивались ради заполнения шкалы.

## 6. Источники и проверки

**Заявления исходного автора, текущим исполнителем не воспроизведены:** опыты в песочнице (Ubuntu 24.04, bash 5.2.21, ядро 6.18; root и созданные пользователи alice/bob):
- stdout-redirect, redirect-order, word-splitting, pipefail (rc=0, с pipefail rc=2), errexit-function («после false», «конец»), pipe-subshell (0), cut-vs-awk, uniq-adjacent, find-print0 (xargs, -d '\n', while read на имени с переводом строки), exec-builtin;
- hardlink-rm, symlink-relative (битая ссылка), mv-open-log (запись идёт в переименованный файл), deleted-open (обрезка через /proc/PID/fd), hidden-under-mount (файл под tmpfs виден через mount --bind / в отдельном пространстве монтирования);
- v2: empty-test («задан»), sigpipe-pipefail (код 141 с pipefail, 0 без него), copytruncate-sparse (логический размер 5 000 100 байт при 8 блоках), default-acl-umask (umask 077, а getfacl «group:devs:rwx #effective:rw-», bob пишет; контроль без ACL по умолчанию — отказ);
- dir-x-no-r, delete-readonly, umask-new (640/750), acl-mask (getfacl «#effective:r--», отказ в записи), setuid-script (id -u = UID bob), group-relogin (старый процесс без новой группы, новый вход — с ней), pid1-signal (bash как PID 1 в unshare --pid пережил SIGTERM и SIGINT, обычный bash завершился).

Man-страницы той же системы: bash(1) — set -e и исключения, код конвейера, lastpipe, рассылка SIGHUP; execve(2) — setuid у скриптов; pid_namespaces(7); proc_loadavg(5); proc_pid_oom_score(5); systemd.unit(5) — Requires=/After=/BindsTo=; systemd.service(5) — Restart=, чистые сигналы, сброс ExecStart; systemd.kill(5) — KillMode; journald.conf(5) — Storage=auto; systemctl(1) — daemon-reload, неявная перезагрузка при enable; ssh(1) — -L; v2: ipv6(7) — IPV6_V6ONLY и bindv6only=0; systemd.timer(5) — Persistent=; systemctl(1) — mask; systemd.service(5) — Type=simple и совет использовать forking для самодемонизирующихся программ.

Без опыта в песочнице (нет модуля dummy и sshd), по общеизвестной документации: правило самого длинного префикса, StrictModes (sshd_config(5)), dig и NSS, порядок правил iptables, PMTUD (RFC 1191; чёрные дыры — RFC 2923), vm.oom_kill_allocating_task, FHS 3.0; v2: rp_filter (документация ядра ip-sysctl, RFC 3704) — без опыта, в песочнице нет второго интерфейса и IPv6.

## 7. Исходная самопроверка автора (история)

- Официального парсера v6 у меня нет. Банк проверен **собственным приблизительным валидатором** `linux-expert/validate_v6.py`: метаданные, порядок полей, ID, ответы и разборы ошибок, ссылки на статьи, одинаковые формулировки умений, неэкранированные `$`, запрещённые начала строк, таблицы и нумерованные списки в Body. Результат: 0 ошибок. Это не замена парсеру приложения.
- Рисунков нет: ни одной задаче они не нужны.
- Импорт в приложение и отображение не проверялись.
- Независимая проверка по Приложению C не проводилась. Статус: **«author self-check; no independent review»**.

## 8. Независимая проверка и перевод — TASK_008, 2026-12-06

Исходный ru SHA-256 337b806ee9e5f7c46ce7ad4ccbc63427706af74c69f98178cdc9ab2b16dc2390, notes c19e4d139df6a5d02e11bbc32734d081ddfbda13f7a7452e008f71e69566d107. Свежий code-critic получил только вопросы/варианты; до раскрытия ключей зафиксировал 66 решений. [Слепой результат](../../docs/reports/assets/task-008/linux-blind-result.json) предшествовал [раскрытой проверке](../../docs/reports/assets/task-008/linux-disclosed-result.json): 66 карточек, 28 статей, 72 связи, все ключи совпали с выбранными ответами, но это не устранило дефекты условий.

Приняты фактические L-D01–L-D11: полная default mask и новый файл; исключения Restart; настроенный wait-online; существование раздельных имён; правила объединения systemd; направление -R; смещение в kernel open file description и O_APPEND; очереди accept/SYN; границы вердикта iptables; ограничения cut для CSV; настроенная передача syslog. L-D13 сузил pm-special/txt-pipeline и выделил fs-offset-allocation. L-D12 принят как ограничение диапазона. Для L-D14 убраны дословные учебные примеры, а пара базового hosts-file и применения NSS сохранена с ограничением независимости. [Изменения](../../docs/reports/assets/task-008/linux-repairs.json) и [адресные уточнения](../../docs/reports/assets/task-008/linux-repairs-second.json) сохраняют before/after.

Источники спорных фактов: [ACL](https://man7.org/linux/man-pages/man5/acl.5.html), [systemd.unit](https://www.freedesktop.org/software/systemd/man/latest/systemd.unit.html), [systemd.service](https://www.freedesktop.org/software/systemd/man/latest/systemd.service.html), [wait-online](https://systemd.io/NETWORK_ONLINE/), [OpenSSH](https://man.openbsd.org/ssh), [open](https://man7.org/linux/man-pages/man2/open.2.html), [truncate](https://man7.org/linux/man-pages/man2/truncate.2.html), [listen](https://man7.org/linux/man-pages/man2/listen.2.html), [journald](https://www.freedesktop.org/software/systemd/man/latest/journald.conf.html), [GNU cut](https://www.gnu.org/software/coreutils/manual/html_node/cut-invocation.html).

Английский перевод выполнен основным агентом по исправленному ru. Переведены заголовок, подтемы, Skill, все вопросы/варианты/подсказки/объяснения/ошибки и все статьи. ID, порядок, уровни, ключи, связи и команды сохранены; комментарии внутри учебных примеров переведены, строковые литералы команд остаются исходными. Рисунков нет. Структурный паритет проверяет buildCatalog; смысл всех 66 карточек и 28 статей проверен независимым критиком. Linux-команды на реальных данных в Windows не запускались. [Адресная перепроверка и смысл EN](../../docs/reports/assets/task-008/linux-recheck-translation.json) охватила изменённые статьи и 32 входящие связи; исходные проверенные hash сохранены в свидетельстве. Последующая правка notes фиксирует только результат этой проверки. Итоговые hash/ревизия и продуктовая QA — в [REPORT_008](../../docs/reports/REPORT_008_00_practice_review_linux.md).
