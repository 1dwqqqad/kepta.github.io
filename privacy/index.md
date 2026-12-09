---
title: KepKep — политика конфиденциальности / Privacy Policy
lang: ru
layout: default
---

# KepKep — политика конфиденциальности {#ru}

[English](#en)

**Действует с:** 9 декабря 2026

**Разработчик:** Aleksei Vlasov

**Почта для вопросов:** [keptatodo@gmail.com](mailto:keptatodo@gmail.com)

KepKep — приложение для быстрых записей: задач, заметок и списков. Эта страница описывает, какие данные приложение
хранит, что и кому оно передаёт и как это остановить.

## Где хранятся ваши данные

Всё, что вы записываете в KepKep, — записи, папки, проекты, настройки, приложенные снимки, звук голосовых записей и места
напоминаний — хранится **на вашем телефоне**, в закрытой папке приложения. Учётная запись в KepKep необязательна, и
записи на сервере KepKep не хранятся — ни без неё, ни с ней.

**Резервная копия Android.** Если на телефоне включено резервное копирование Android, система сама сохраняет копию ваших
записей (вместе с местами напоминаний) и настроек KepKep в вашем аккаунте Google и возвращает её, когда вы заново ставите
приложение или настраиваете новый телефон. Снимки и звук в эту копию не входят — они переезжают только при прямом переносе
данных с телефона на телефон. Копию делает и хранит Android, а не KepKep: разработчик её не получает и прочитать не может; на
телефонах с Android 9 и новее и блокировкой экрана она зашифрована кодом блокировки. Выключить копирование или стереть копию
можно в настройках Android, в разделе резервного копирования.

Удаление приложения или очистка его данных в настройках Android стирает всё, что KepKep хранит на телефоне; копия в аккаунте
Google при этом остаётся, и при новой установке приложения Android вернёт её.

## Учётная запись и вход — только если вы входите

Войти в KepKep можно тремя способами:

- **Через Google.** Google передаёт KepKep вашу **почту**, **имя**, **ссылку на фото профиля** и **номер вашей учётной записи
  Google**.
- **Через Facebook.** Вход идёт в браузере, на странице Facebook, и с вашего согласия на ней Facebook передаёт KepKep вашу
  **почту**, **имя**, **ссылку на фото профиля** и **номер вашей учётной записи Facebook** (разрешения `email` и
  `public_profile`). Список друзей, публикации и другие сведения KepKep не запрашивает и от вашего имени ничего не публикует.
- **Почтой.** На почту приходит письмо с кодом входа; письмо отправляет сервис рассылки **Resend** (resend.com).

Учётные записи хранит сервер KepKep на **Supabase** (supabase.com) — облачном сервисе, который работает для KepKep по его
поручению; сервер находится в Южной Корее (Сеул). На нём хранятся почта, способ входа и то, что передали Google или Facebook, а
также суточный счёт голосового ввода через сервер (секунды звука и число разборов за день — см. ниже). Как при всяком запросе
в интернет, сервер видит адрес IP телефона; журналы запросов Supabase хранит недолго. Почта нужна KepKep, чтобы узнавать вас
при входе; других писем, кроме писем с кодом, KepKep не присылает.

Google и Facebook узнают, что вы вошли в KepKep, и обрабатывают это по своим правилам:
[Политика конфиденциальности Google](https://policies.google.com/privacy) и
[Политика конфиденциальности Meta](https://www.facebook.com/privacy/policy/).

**Выход** из учётной записи оставляет записи на телефоне. **Удалить учётную запись** можно в приложении («Ещё» → строка
учётной записи → «Удалить учётную запись») или без приложения — на странице
[kepkep.app/delete-account](https://kepkep.app/delete-account/), кодом из письма на почту учётной записи. Удаляются сразу и
насовсем учётная запись — почта, способы входа и всё, что передали Google или Facebook, — и суточный счёт голоса; записи на
телефонах остаются. Чтобы Facebook перестал передавать KepKep сведения, уберите KepKep и в настройках Facebook:
«Настройки и конфиденциальность» → «Настройки» → «Приложения и сайты».

## Что уходит из телефона и кому

### Голосовой ввод — только когда вы им пользуетесь

Речь в текст превращает один из двух распознавателей — выбор в настройках («Распознавание»):

1. **Распознаватель телефона** (по умолчанию, где он есть) — служба распознавания речи, установленная на телефоне; на
   большинстве телефонов это сервис Google. Приложение отдаёт ей **запись вашего голоса** и язык, и служба обрабатывает её на
   телефоне или на своём сервере по своим правилам. Если она запись не возьмёт, запись уходит в Deepgram.
2. **Deepgram** (deepgram.com) — распознавание речи. Приложение отправляет **запись вашего голоса** и подсказку языка;
   в ответ приходит текст.

Сказанное разбирает **OpenAI** (openai.com): дата, время, напоминания, повтор, подпункты. Приложение отправляет
**распознанный текст**, **текущие дату, время и часовой пояс телефона** и **названия ваших папок и проектов** (чтобы
сказанное «в папку Дом» нашло вашу папку); в ответ приходит разобранная запись.

Если вы вошли в учётную запись, запись голоса и текст идут к Deepgram и OpenAI **через сервер KepKep** (Supabase): он передаёт
их дальше, не сохраняя, и записывает только суточный счёт — сколько секунд звука распознано и сколько раз разобран текст.

Deepgram и OpenAI находятся за пределами России (в США) и обрабатывают переданное по своим правилам. Если голосовым вводом не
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
- **Интернет и состояние сети** — для входа, голосового ввода, карты и поиска мест (см. выше).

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

**Effective:** December 9, 2026

**Developer:** Aleksei Vlasov

**Contact:** [keptatodo@gmail.com](mailto:keptatodo@gmail.com)

KepKep is an app for quick capture of tasks, notes and lists. This page explains what data the app stores, what it sends
and to whom, and how to stop it.

## Where your data is stored

Everything you put into KepKep — records, folders, projects, settings, attached photos, the audio of voice records and
reminder places — is stored **on your phone**, in the app's private storage. A KepKep account is optional, and your
records are not stored on the KepKep server, with an account or without one.

**Android backup.** If Android backup is turned on on your phone, the system itself saves a copy of your KepKep records
(including reminder places) and settings to your Google account and puts it back when you reinstall the app or set up a new
phone. Photos and audio are not part of that copy — they move only in a direct phone-to-phone data transfer. The copy is made
and kept by Android, not by KepKep: the developer does not receive it and cannot read it; on phones with Android 9 or later and
a screen lock it is encrypted with your lock code. You can turn the backup off or erase the copy in Android settings, in the
backup section.

Uninstalling the app or clearing its data in Android settings erases everything KepKep stores on the phone; the copy in your
Google account stays, and Android restores it when the app is installed again.

## Account and sign-in — only if you sign in

You can sign in to KepKep in three ways:

- **With Google.** Google gives KepKep your **email address**, **name**, **profile photo link** and **Google account ID**.
- **With Facebook.** Sign-in happens in the browser, on a Facebook page, and with your consent there Facebook gives KepKep
  your **email address**, **name**, **profile photo link** and **Facebook user ID** (the `email` and `public_profile`
  permissions). KepKep does not ask for your friends list, posts or anything else and never posts on your behalf.
- **By email.** A sign-in code arrives by email; the email is sent by the **Resend** mailing service (resend.com).

Accounts are kept by the KepKep server on **Supabase** (supabase.com), a cloud service that works for KepKep on its behalf;
the server is in South Korea (Seoul). It stores your email address, how you sign in and what Google or Facebook passed on,
and also the daily count of voice input through the server (seconds of audio and number of parses per day — see below). As
with any internet request, the server sees the phone's IP address; Supabase keeps request logs only briefly. KepKep uses
your email address to recognize you when you sign in and sends you no emails other than sign-in codes.

Google and Facebook learn that you signed in to KepKep and handle that under their own terms: the
[Google Privacy Policy](https://policies.google.com/privacy) and the
[Meta Privacy Policy](https://www.facebook.com/privacy/policy/).

**Signing out** keeps your records on the phone. **To delete your account**, use the app (More → the account row → Delete
account) or, without the app, the page [kepkep.app/delete-account](https://kepkep.app/delete-account/) with a code sent to
the account's email. This deletes right away and for good the account — the email address, the sign-in methods and
everything Google or Facebook passed on — and the daily voice count; the records on your phones stay. To stop Facebook from
passing information to KepKep, also remove KepKep in Facebook's settings: Settings & privacy → Settings → Apps and websites.

## What leaves the phone, and to whom

### Voice input — only when you use it

Speech is turned into text by one of two recognizers, chosen in settings ("Recognition"):

1. **The phone's recognizer** (the default where there is one) — the speech recognition service installed on the phone; on
   most phones this is a Google service. The app gives it **the recording of your voice** and the language, and the service
   processes it on the phone or on its own server under its own terms. If it doesn't take the recording, the recording goes
   to Deepgram.
2. **Deepgram** (deepgram.com) — speech recognition. The app sends **the recording of your voice** and a language hint and
   receives the text.

What was said is parsed by **OpenAI** (openai.com): date, time, reminders, repeat, subtasks. The app sends **the recognized
text**, **the phone's current date, time and time zone** and **the names of your folders and projects** (so that "to the
Home folder" finds your folder) and receives the parsed record.

If you are signed in, the voice recording and the text go to Deepgram and OpenAI **through the KepKep server** (Supabase): it
passes them on without storing them and records only the daily count — how many seconds of audio were recognized and how many
times text was parsed.

Deepgram and OpenAI are outside Russia (in the USA) and process the data under their own terms. If you don't use voice
input, none of this is sent. Without a connection, a recording waits on the phone and is sent when the connection returns.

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
- **Internet and network state** — for sign-in, voice input, the map and place search (see above).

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
