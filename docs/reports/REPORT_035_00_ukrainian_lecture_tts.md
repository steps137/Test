# REPORT_035 — Поиск TTS для украинской лекции

**Дата** 2026-12-16. **Статус** COMPLETE для [исследования](../tasks/TASK_035_00_ukrainian_lecture_tts.md).

**Common:** project-pinned `5.6.1` (`PROJECT_PROFILE.yaml`, `COMMON_LOCK.json`); runtime-observed `UNKNOWN` (`agents-common version --verbose` вернула `Access is denied`).

Для первого раунда без оплаты предложены локальные OmniVoice и Piper. У OmniVoice подтверждены украинский язык, выгрузка WAV и некоммерческая лицензия предобученных весов. Azure Speech F0 подходит для облачной контрольной записи при доступном бесплатном ресурсе. Respeecher Space, ElevenLabs Multilingual v2 и Google Chirp 3: HD остаются дополнительными кандидатами при подходящих условиях бесплатной пробы. [Сравнение, критерии и два украинских сценария](../research/ukrainian-lecture-tts.md).

По официальным источникам проверены наличие украинского языка, способы выгрузки дорожек, условия доступа и пробные тарифы. Официальная страница демо OmniVoice открылась. В доступном проектном Python 3.12 x64 нет Piper, OmniVoice и PyTorch. Локальный запуск, время генерации, прослушивание одинаковых дорожек и оценка детского восприятия имеют статус NOT_VERIFIED.

## Восстановление контекста

Исходная рабочая база `main@5c0c12a`. Для продолжения прочитать [дерево](../brainstorming/26-12-16_lecture-before-test/lecture-before-test.json), [сравнение](../research/ukrainian-lecture-tts.md) и [текущее состояние](../context/PROJECT_STATE.md). Следующая проверка — синтезировать две украинские реплики каждым доступным кандидатом и прослушать их со слайдами в одинаковых условиях.
