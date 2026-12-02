---
title: KepKep — политика конфиденциальности / Privacy Policy
lang: ru
layout: default
---

# KepKep — политика конфиденциальности {#ru}

[English](#en)

**Действует с:** 15 ноября 2026

**Разработчик:** Aleksei Vlasov

**Почта для вопросов:** [keptatodo@gmail.com](mailto:keptatodo@gmail.com)

KepKep — приложение для быстрых записей: задач, заметок и списков. Эта страница описывает, какие данные приложение
хранит, что и кому оно передаёт и как это остановить.

## Где хранятся ваши данные

Всё, что вы записываете в KepKep, — записи, папки, проекты, настройки, приложенные снимки, звук голосовых записей и места
напоминаний — хранится **только на вашем телефоне**, в закрытой папке приложения. Учётной записи в KepKep нет, и на свой
сервер приложение ничего не отправляет. Резервное копирование Android для KepKep выключено: данные приложения не копируются в
облако Google.

Удаление приложения или очистка его данных в настройках Android стирает всё, что KepKep хранит.

## Что уходит из телефона и кому

### Голосовой ввод — только когда вы им пользуетесь

Чтобы превратить речь в запись, KepKep использует два сервиса:

1. **Deepgram** (deepgram.com) — распознавание речи. Приложение отправляет **запись вашего голоса** и подсказку языка;
   в ответ приходит текст.
2. **OpenAI** (openai.com) — разбор сказанного: дата, время, напоминания, повтор, подпункты. Приложение отправляет
   **распознанный текст**, **текущие дату, время и часовой пояс телефона** и **названия ваших папок и проектов** (чтобы
   сказанное «в папку Дом» нашло вашу папку); в ответ приходит разобранная запись.

Оба сервиса находятся за пределами России (в США) и обрабатывают переданное по своим правилам. Если голосовым вводом не
пользоваться, ничего из этого не отправляется. Без сети запись ждёт на телефоне и отправляется, когда сеть появится.

### Напоминания о месте — только когда вы ими пользуетесь

KepKep собирает данные о местоположении, чтобы напомнить о задаче, когда вы придёте к выбранному месту или уйдёте от него,
**даже когда приложение закрыто или не используется**. Для этого нужны точное местоположение и доступ к нему в фоне.

- **Сервисы Google Play** на телефоне следят за местами: KepKep передаёт им круги вокруг ваших мест (координаты и радиус), а
  они сообщают приложению, когда вы вошли в круг или вышли из него. У них же приложение берёт местоположение телефона — для
  кнопок «Текущее» и «Моё положение» и чтобы открыть карту там, где вы.
- **Карта Google** (Google Maps) получает **показанную область карты**; когда местоположение разрешено, карта открывается на нём
  и отмечает, где вы.
- **Поиск мест Google** (Google Places) получает **набранный текст**, **середину показанной карты** (чтобы подсказки были
  рядом) и язык телефона, а при выборе подсказки — её номер; в ответ даёт места и их координаты. Место из поиска хранит номер
  места Google, и раз в несколько недель KepKep спрашивает у Google его координаты заново по этому номеру — так велят условия
  Google; координаты, не обновившиеся за месяц, стираются.
- **Геокодер Android** называет адрес точки, на которой встала карта или кнопка «Текущее», — на большинстве телефонов это
  сервис Google; он получает **координаты точки** и язык телефона.

Середина карты и точка адреса часто и есть ваше местоположение. Как при всяком запросе в интернет, Google видит и адрес IP
телефона. Карта и поиск Google работают по правилам Google: [Дополнительные условия использования Google Карт и Google Планета
Земля](https://maps.google.com/help/terms_maps/) и [Политика конфиденциальности Google](https://policies.google.com/privacy).

Места (координаты, радиус, имя и настройки), сохранённые места и журнал срабатываний (когда, у какого места, приход или уход,
точность — до 500 строк) хранятся на телефоне. На свой сервер KepKep координаты не отправляет и ни для чего, кроме напоминаний,
не использует. Если не прикреплять места и не открывать карту в окне напоминания, ничего из этого не происходит.

### Отправка записи другому человеку — только по вашей команде

Когда вы выбираете «Поделиться», запись уходит в то приложение, которое вы выберете, — текстом или файлом KepKep. Файл
KepKep несёт копию записи без обсуждения, соавторов, места, снимков и звука. Полученный файл KepKep добавляется к вам только после
вашего подтверждения.

### Больше никуда

KepKep не содержит рекламы, систем аналитики и отслеживания и не продаёт и не передаёт ваши данные никому, кроме сказанного
выше.

## Разрешения и зачем они нужны

- **Микрофон** — записывать голос для голосового ввода. Спрашивается при первой записи.
- **Уведомления, точные будильники, запуск после перезагрузки** — напоминать о записях вовремя.
- **Местоположение (приблизительное)** — только когда вы прикрепляете к записи место. Место хранится в записи на
  телефоне; открывая его, KepKep передаёт координаты выбранному вами приложению карт.
- **Местоположение (точное и в фоне)** — только для напоминаний о месте (см. выше). Спрашивается при первом месте у
  напоминания, доступ в фоне — отдельным шагом после него, и перед каждым — объяснение. Без точного напоминания о месте не
  работают, без доступа в фоне — не приходят, пока приложение закрыто; всё остальное работает.
- **Календарь (чтение)** — только когда вы переносите события из календаря телефона в KepKep. KepKep в календарь ничего
  не пишет.
- **Интернет и состояние сети** — для голосового ввода, карты и поиска мест (см. выше).

Снимки приложение получает через приложение камеры или выбор файла и хранит у себя; к приложенным файлам оно держит
только ссылку и право их открыть.

## Экран блокировки и виджеты

Карточка ближайшей записи на экране блокировки и виджеты показывают ваши записи. Текст записей на экране блокировки
можно скрыть в настройках («Экран блокировки» → «Текст записей»). Записывать с экрана блокировки без разблокировки можно,
только если вы это разрешили («Запись без разблокировки»).

## Дети

KepKep не предназначено специально для детей и не собирает сведений о возрасте.

## Изменения

Если поведение приложения изменится так, что это касается сказанного здесь, эта страница обновится, а дата в её начале
сменится.

## Связь

Вопросы и просьбы — на [keptatodo@gmail.com](mailto:keptatodo@gmail.com).

---

# KepKep — Privacy Policy {#en}

**Effective:** November 15, 2026

**Developer:** Aleksei Vlasov

**Contact:** [keptatodo@gmail.com](mailto:keptatodo@gmail.com)

KepKep is an app for quick capture of tasks, notes and lists. This page explains what data the app stores, what it sends
and to whom, and how to stop it.

## Where your data is stored

Everything you put into KepKep — records, folders, projects, settings, attached photos, the audio of voice records and
reminder places — is stored **only on your phone**, in the app's private storage. KepKep has no accounts and sends nothing
to a server of its own. Android backup is turned off for KepKep: its data is not copied to Google's cloud.

Uninstalling the app or clearing its data in Android settings erases everything KepKep stores.

## What leaves the phone, and to whom

### Voice input — only when you use it

To turn speech into a record, KepKep uses two services:

1. **Deepgram** (deepgram.com) — speech recognition. The app sends **the recording of your voice** and a language hint and
   receives the text.
2. **OpenAI** (openai.com) — understanding what was said: date, time, reminders, repeat, subtasks. The app sends **the
   recognized text**, **the phone's current date, time and time zone** and **the names of your folders and projects** (so
   that "to the Home folder" finds your folder) and receives the parsed record.

Both services are outside Russia (in the USA) and process the data under their own terms. If you don't use voice input,
none of this is sent. Without a connection, a recording waits on the phone and is sent when the connection returns.

### Location reminders — only when you use them

KepKep collects location data to remind you about a task when you arrive at or leave a place you chose, **even when the app
is closed or not in use**. This needs precise location and access to it in the background.

- **Google Play services** on the phone watch the places: KepKep gives them circles around your places (coordinates and
  radius), and they tell the app when you enter or leave a circle. The app also gets the phone's location from them — for the
  "Current" and "My location" buttons and to open the map where you are.
- **Google Maps** receives **the visible area of the map**; if location is allowed, the map opens on it and marks where you
  are.
- **Google Places** search receives **the text you type**, **the centre of the visible map** (so that suggestions are nearby)
  and the phone's language, and, when you pick a suggestion, its ID; it returns places with their coordinates. A place picked
  from search keeps its Google place ID, and every few weeks KepKep asks Google for its coordinates again by that ID, as
  Google's terms require; coordinates not refreshed within a month are deleted.
- **The Android geocoder** names the address of the point where the map stopped or that the "Current" button found — on most
  phones this is a Google service; it receives **the point's coordinates** and the phone's language.

The centre of the map and the point of an address are often your own location. As with any internet request, Google also
sees the phone's IP address. The map and search are subject to Google's terms: the [Google Maps/Google Earth Additional Terms
of Service](https://maps.google.com/help/terms_maps/) and the [Google Privacy Policy](https://policies.google.com/privacy).

Places (coordinates, radius, name and settings), saved places and the trigger log (when, at which place, arrival or leaving,
accuracy — up to 500 lines) are stored on the phone. KepKep does not send coordinates to a server of its own and uses them
for nothing but reminders. If you don't attach places and don't open the map in the reminder window, none of this happens.

### Sending a record to another person — only on your command

When you choose "Share", the record goes to the app you pick — as text or as a KepKep file. A KepKep file carries a copy of
the record without comments, collaborators, location, photos or audio. A received KepKep file is added only after you confirm.

### Nowhere else

KepKep has no ads, analytics or tracking, and does not sell or pass your data to anyone beyond what is described above.

## Permissions and why

- **Microphone** — to record your voice for voice input. Asked at the first recording.
- **Notifications, exact alarms, start after reboot** — to remind you on time.
- **Location (approximate)** — only when you attach a place to a record. The place is stored in the record on the phone;
  opening it passes the coordinates to the maps app you choose.
- **Location (precise and in the background)** — only for location reminders (see above). Asked for at the first place of a
  reminder, background access in a separate step after it, each with an explanation first. Without precise location, location
  reminders don't work; without background access, they don't come while the app is closed; everything else works.
- **Calendar (read)** — only when you import events from the phone's calendar into KepKep. KepKep writes nothing to the
  calendar.
- **Internet and network state** — for voice input, the map and place search (see above).

Photos come from the camera app or the file picker and are stored by the app; for attached files, the app keeps only a
link and the right to open them.

## Lock screen and widgets

The nearest-record card on the lock screen and the widgets show your records. Text on the lock screen can be hidden in
settings ("Lock screen" → "Entry text"). Capturing from the lock screen without unlocking works only if you have allowed it
("Capture without unlocking").

## Children

KepKep is not directed at children and does not collect age information.

## Changes

If the app's behaviour changes in a way that affects what is said here, this page will be updated and the date at its top
will change.

## Contact

Questions and requests: [keptatodo@gmail.com](mailto:keptatodo@gmail.com).
