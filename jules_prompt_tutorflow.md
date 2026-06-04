# Build a Teacher Dashboard Web App — "TutorFlow / Панель преподавателя"

## Project Overview

Build a full multi-page **React SPA** — a personal workspace for a language school teacher. The product is called **"Панель преподавателя"** (Teacher's Panel). All text in the UI is in **Russian**. Use **mock data** (JSON or inline constants) for everything — no real backend needed.

Attached screenshots show every screen. Use them as the primary visual reference.

---

## Tech Stack

- **React 18 + TypeScript**
- **React Router v6** (client-side routing)
- **Tailwind CSS** (styling)
- **Recharts** (all charts: bar, line, donut, radar)
- **Lucide React** (icons)
- All data from mock JSON files in `/src/mock/`

---

## Design System

### Colors
```
Sidebar background:   #12126B  (deep navy)
Primary accent:       #6B4EFF  (purple/violet)
Primary light:        #EEF2FF  (hover/selected bg)
Content background:   #FFFFFF
Body background:      #F4F5FF  (very light lavender)
Text primary:         #1E1E4B
Text secondary:       #6B7280
Green success:        #22C55E
Orange warning:       #F59E0B
Red error:            #EF4444
Blue info:            #3B82F6
```

### Typography
- Font: **Inter** (Google Fonts)
- Page titles: 28px bold, color #1E1E4B
- Section headers: 18px semibold
- Body: 14px regular
- Small labels/captions: 12px, color #6B7280

### Layout
- **Left sidebar**: fixed, 260px wide, dark navy (#12126B), full height
- **Top header**: fixed, white, height 64px, shadow-sm, full width minus sidebar
- **Main content**: scrollable, padding 32px, background #F4F5FF
- **Cards**: white background, border-radius 16px, shadow-sm, padding 24px

### Sidebar Structure
```
[Logo area]
  - Graduation cap icon (white)
  - "Панель преподавателя" text (white, 14px, two lines)

[Nav items — each item]:
  - Icon (24px) + Label text
  - Inactive: white 70% opacity
  - Active: white bg-white/15 rounded-xl, full white text
  - "Вопросы студентов" has a red badge with unread count

[Nav items in order]:
  1. Профиль          (UserCircle icon)
  2. Расписание       (Calendar icon)
  3. Список студентов (Users icon)
  4. Список групп     (UsersRound icon)
  5. KPI статистика   (BarChart2 icon)
  6. Вопросы студентов (MessageCircle icon) + red badge "3"
  7. Материалы        (BookOpen icon)

[Bottom tip card]:
  - Background: rgba(255,255,255,0.1), rounded-xl, padding 16px
  - Lightbulb icon (yellow) + "Полезный совет" header
  - Rotating tip text (3 tips total, auto-rotate or dots to switch)
  - 3 dot pagination indicators
```

### Top Header Structure
```
Left:   Hamburger menu icon (collapses/expands sidebar)
Right:  Bell icon with red dot | User avatar circle + "Иванова Анна" + "Преподаватель" subtitle + ChevronDown
```

---

## Routes & Pages

| Route | Page |
|---|---|
| `/` | Redirect to `/schedule` |
| `/profile` | Профиль |
| `/schedule` | Расписание |
| `/students` | Список студентов |
| `/students/:id` | Карточка студента |
| `/groups` | Список групп |
| `/groups/:id` | Студенты группы |
| `/kpi` | KPI статистика |
| `/questions` | Вопросы студентов |
| `/materials` | Материалы |
| `/report/:lessonId` | Отчет после урока |

---

## Page 1 — Расписание (Schedule) `/schedule`
*(Reference: image__6_.png = Day view, image__7_.png = Month view)*

### Layout
Two view modes: **Day** and **Month**. Default: Day view.

### Header bar (below page title)
- Left: `<` arrow button | calendar icon + current date text (e.g. "2 июня 2025, Понедельник") | `>` arrow button
- Right: "Сегодня" button (outlined purple) | "+ Добавить занятие" button (filled purple with `+` icon)

### Day View
- Vertical timeline from **08:00 to 23:00**, each row = 1 hour (60px height)
- Time labels on the left (08:00, 09:00, etc.), gray, 12px
- Events displayed as horizontal rounded blocks spanning their time range:
  - Background: #EEF2FF (light lavender)
  - Left border: 4px solid #6B4EFF
  - Content: time range (bold) + event title
  - Fully clickable
- Mock events for current day:
  - 09:00–10:00 "Аружан — Индивидуальный урок"
  - 11:30–12:30 "Группа A2"
  - 14:00–15:30 "Созвон со студентом"
  - 17:00–18:00 "Speaking Club"
  - 20:00–21:00 "Проверка материалов"
- Toggle to month view: add a toggle button group (Day | Month) in the header

### Month View
- Standard calendar grid: columns Mon–Sun, rows = weeks
- Month navigation with arrows + "Июнь 2025" clickable dropdown
- Days with events show a small pill: `● Есть занятия` (purple dot + text)
- Current day: highlighted with purple border
- Clicking a day → switches to Day view for that date

---

## Page 2 — Список студентов (Students List) `/students`
*(Reference: image__4_.png)*

### Filter bar
- Dropdown: "Отдел: Академический отдел" (with building icon)
- Search input: "Поиск студента" (with magnifier icon)
- Dropdown: "Уровень: Все" (with chevron)
- Filter/settings icon button (right)

### Student Cards Grid (2 columns)
Each card (white, rounded-2xl, shadow-sm):
```
[Avatar circle — gray, user icon inside]  [Name — bold 16px]     [Status badge: "Активен" green]
                                            [Поток XX — gray 13px]
[Clock icon] Уровень: A2 Элементарный  |  [Card icon] **** XXXX
```
- Clicking any card → navigate to `/students/:id`

### Mock data (8 students):
```json
[
  { "id": 1, "name": "Абдрахманова Айгерим", "stream": 67, "level": "A2 Элементарный", "phone": "4821", "status": "Активен" },
  { "id": 2, "name": "Сулейманов Арман", "stream": 67, "level": "A2 Элементарный", "phone": "7153", "status": "Активен" },
  { "id": 3, "name": "Тлеуберди Аружан", "stream": 67, "level": "A2 Элементарный", "phone": "9284", "status": "Активен" },
  { "id": 4, "name": "Муратова Алия", "stream": 67, "level": "A2 Элементарный", "phone": "7712", "status": "Активен" },
  { "id": 5, "name": "Кенесов Данияр", "stream": 59, "level": "B1 Средний", "phone": "2039", "status": "Активен" },
  { "id": 6, "name": "Бекболатова Динара", "stream": 59, "level": "B1 Средний", "phone": "3492", "status": "Активен" },
  { "id": 7, "name": "Жумабаева Мадина", "stream": 63, "level": "A1 Начальный", "phone": "5637", "status": "Активен" },
  { "id": 8, "name": "Оразбеков Еркебулан", "stream": 68, "level": "B1+ Средний+", "phone": "6198", "status": "Активен" }
]
```

---

## Page 3 — Карточка студента (Student Profile) `/students/:id`
*(Reference: image__2_.png)*

### Student Header Card
Full-width white card:
- Round photo (60px, left)
- ФИО: bold 20px
- Info chips in a row: Номер (**** 4821) | Пакет обучения: Premium | Вид обучения: Индивидуальный | Статус button (filled purple "Активен")
- Below: status toggle tabs (pill-shaped): `● Активен` (purple/active) | `● Заморозка` (yellow) | `● Просит возврат` (red) | `● Ушел на возврат` (gray)

### Three Info Cards (3-column grid)

**Card A — История касаний:**
- Title with calendar-check icon
- List of 5 rows: Date | icon (calendar = Урок, phone = Созвон) | type label
- Dates: 02.06 (Урок), 31.05 (Созвон), 29.05 (Урок), 26.05 (Созвон), 24.05 (Урок)

**Card B — Посещение занятий:**
- Title with calendar icon
- Donut chart (Recharts): 87% filled (purple), center label "87% посещаемость"
- Below: "26 из 30 занятий" in gray

**Card C — Радар навыков:**
- Title with target icon
- Radar chart (Recharts RadarChart), 5 axes:
  - Слушание, Лексика, Словарный запас, Грамматика, Чтение
  - Fill: rgba(107,78,255,0.3), stroke: #6B4EFF
  - Mock values: Слушание:80, Лексика:75, Словарный запас:65, Грамматика:70, Чтение:85

### Progress Timeline Chart
Full-width card — "Прогресс по таймлайну":
- Line chart (Recharts LineChart) with labeled data points
- X-axis: месяц/год labels (Декабрь '24 through Июнь '25)
- Y-axis: 0% to 100%
- Each point has a percentage label above it
- Data: Dec:35%, Jan:50%, Feb:62%, Mar:68%, Apr:75%, May:82%, Jun:87%
- Line color: #6B4EFF, area fill: rgba(107,78,255,0.1)

---

## Page 4 — Список групп (Groups List) `/groups`
*(Reference: image__1_.png)*

### Filter bar
Same structure as Students List: Отдел dropdown | Search | Уровень dropdown | Filter icon

### Group Cards Grid (2 columns)
Each card:
```
[People icon]  [Group Name — bold]               [Моя группа — purple badge top-right]
               [Поток XX — gray]
[Clock] Уровень: [value]  [People] Формат: [value]  [User+] Студентов: [value]
[Calendar] Расписание: [days/time]                  [Открыть >] button (outlined purple)
```
- Clicking "Открыть" → `/groups/:id`

### Mock groups data:
```json
[
  { "id": 1, "name": "Группа A2", "stream": 67, "level": "A2 — Элементарный", "format": "Групповой", "students": 12, "schedule": "Вт / Чт 19:00 – 20:30" },
  { "id": 2, "name": "Группа B1", "stream": 59, "level": "B1 — Средний", "format": "Групповой", "students": 14, "schedule": "Пн / Ср / Пт 18:00 – 19:30" },
  { "id": 3, "name": "Speaking Club A2", "stream": 72, "level": "A2 — Элементарный", "format": "Разговорный клуб", "students": 8, "schedule": "Сб 11:00 – 12:30" },
  { "id": 4, "name": "Группа A1", "stream": 63, "level": "A1 — Начальный", "format": "Групповой", "students": 11, "schedule": "Вт / Чт 17:30 – 19:00" },
  { "id": 5, "name": "Группа B2", "stream": 55, "level": "B2 — Выше среднего", "format": "Групповой", "students": 10, "schedule": "Пн / Ср 19:00 – 20:30" },
  { "id": 6, "name": "English for Work B1+", "stream": 68, "level": "B1+ — Средний+", "format": "Практический курс", "students": 9, "schedule": "Пт 19:00 – 20:30" }
]
```

---

## Page 5 — Студенты группы (Group Detail) `/groups/:id`
*(Reference: image__3_.png)*

### Breadcrumb
`Список групп / Группа А2 / ` + purple badge "Поток 67"

### Group Info Header Card
4-column layout:
- Left: large colored square (e.g. purple bg) with level code "A2" in white, "Текущая группа" below
- Column 2: bar chart icon | "Уровень" label | "A2 — Элементарный" bold | "Pre-Intermediate" gray
- Column 3: calendar icon | "Формат обучения" | "Групповой" bold | "Онлайн" gray
- Column 4: people icon | "Студентов в группе" | "8" bold | "Активных студентов" gray | "Поток 67" outlined badge

### Student Table
- Tab bar: "Группа А2" tab (active, purple) | "8 студентов" (gray badge) | "↓ Экспорт" button (right)
- Table columns: # | ФИО | Номер
- Avatar circle with initials (colored) per row
- Rows clickable → `/students/:id`

---

## Page 6 — Вопросы студентов (Student Questions) `/questions`
*(Reference: image__5_.png)*

### Page Header
- Title "Вопросы студентов"
- Sub-tab bar: "Академические вопросы" | "Материалы и темы" + toggle pill "🎓 Только академическая часть"

### Two-Panel Split Layout (fixed height, no page scroll)

**LEFT PANEL (400px wide, scrollable list):**
- Search input "Поиск по вопросам"
- "Статус: Все" dropdown (right of search)
- Question items list — each item:
  - Avatar (round photo), Name bold, masked number + level (gray)
  - Status badge: "Новый" (blue), "В работе" (yellow/orange), "Отвечено" (green)
  - Timestamp right-aligned
  - Message preview text (1 line, truncated)
  - Active/selected: light purple bg
  - Unread: blue dot indicator on left
- Pagination bar: "Показано 1–6 из 12" + prev/1/2/next buttons

**RIGHT PANEL (flex-1, chat view):**
- Header: avatar + name + masked number + level + status badge + time (right)
- Divider line
- "Сегодня" date separator (centered, gray)
- Chat messages:
  - Student messages: left-aligned, light gray bubble
  - Teacher replies: right-aligned, light purple bubble (#EEF2FF), with read checkmarks
  - Timestamps below each bubble
- "Прикрепленные материалы" collapsible section:
  - File row: PDF icon + filename + file size + download button
- "Тема:" reference card:
  - Info icon, "Тема: Септики", material/section details below
- Message input bar (bottom, sticky):
  - Text input "Напишите ответ студенту..."
  - Paperclip attachment icon
  - Send button (filled purple, paper plane icon)
- Small note below input: "Ответ будет виден только в рамках академических вопросов"

---

## Page 7 — KPI статистика `/kpi`
*(Reference: image.png)*

### Filter Bar
- Dropdown "Период: Этот месяц" (with calendar icon)
- Toggle button group: Неделя | **Месяц** (active) | Квартал
- Date range picker right: "01 – 31 мая 2025"

### Row 1: Two cards side by side

**Card A — Видеоотзывы студентов:**
- Video camera icon (purple circle bg)
- Title + subtitle "Собрано видеоотзывов"
- Large number: **24**
- Below number: green arrow up + "+33% к прошлому месяцу"
- Bar chart (Recharts BarChart): x-axis days 1–31, bars in purple/lavender, "По дням (май)" title

**Card B — Продления студентов:**
- Refresh/renew icon (purple circle bg)
- Title + subtitle "Сумма продлений и начисленный бонус"
- Right side: "Правила начисления бонуса" link + rules list (До 300 000 тг — 3%, Свыше 300 000 тг — 5%)
- Two big numbers: "Сумма продлений: **342 000 тг**" | "Ваш бонус: **17 100 тг**" (green)
- Progress bar below: filled purple to 342k/500k, threshold marker at 300k with "300 000 тг (порог 3%)" label
- Labels: "0 тг" left, "342 000 тг" right
- Info text: "Свыше 300 000 тг применяется ставка 5%"

### Row 2: Three sections

**Section A — Динамика продлений (50% width):**
- Line chart (Recharts): x-axis weekly dates in May, y-axis 0–400k
- Smooth upward curve
- Legend: "— Сумма продлений, тг"

**Section B — Калькулятор дохода (25% width):**
- Calculator icon (purple circle)
- Input field "Сумма продлений, тг" with placeholder "450 000"
- Calculated result: "Ваш бонус:" + large green number "22 500 тг"
- Two info rows: "до 300 000 тг применяется 3%" + "свыше 300 000 тг применяется 5%"
- Calculation: real-time update on input change

**Section C — Info + Donut chart (25% width):**
- Info card: blue info icon + "Продления добавляются автоматически сразу после оплаты студентом продления курса."
- "Структура KPI за период" title
- Donut chart (Recharts PieChart): purple slice (Видеоотзывы 35%) + green slice (Продления 65%)
- Legend: ● Видеоотзывы 24 (35%) | ● Продления 342 000 тг (65%)
- Total: "Всего активностей: **366**"

---

## Page 8 — Материалы (Materials) `/materials`
*(Reference: image__9_.png)*

### Filter Bar
- Level dropdown "Уровень: A0"
- Search "Поиск материала"
- Level tab pills: **A0** (active, filled) | A1 | A2 | B1
- Sort dropdown "Сортировка"

### Two-Column Layout

**LEFT COLUMN (~68%):**
- Section header: "Программа уровня A0" bold + "Готовая программа с материалами на 5 недель обучения" gray subtitle
- Weekly rows (5 weeks), each row:
  - Left: week number circle (large, purple), topic name bold, description gray (2 lines)
  - Right: icon columns with count badges:
    - "Грамматика" (document icon) — count
    - "Результат" (target icon) — count
    - "1 онлайн сабақ" (video icon) — count
    - "2 онлайн сабақ" (video icon) — count
    - "Үй жұмысы 1-ші сабақ" (homework icon) — count
    - "+5" more button (purple outlined)
  - ">" chevron right
  - Hover: light purple bg
- Row data:
  1. Алфавит и приветствие — Изучаем алфавит, звуки, первые слова и базовые приветствия
  2. Поздороваться и познакомиться — Учимся здороваться, представляться и спрашивать имя
  3. Рассказать, кто я — Кратко рассказываем о себе: имя, возраст, место, род деятельности
  4. Спросить и сказать «не» — Учимся задавать вопросы и вежливо отказывать
  5. Указать и описать предмет — Указываем и описываем предметы и их признаки
- Bottom legend: icon key for all material types

**RIGHT COLUMN (~32%):**
- "Личная база преподавателя" header + "Ваши материалы, доступные только вам" subtitle
- Dashed border upload zone (rounded-xl):
  - Upload cloud icon (gray)
  - "Перетащите файл сюда или нажмите кнопку ниже"
  - "Загрузить материал" button (filled purple)
  - "Поддерживаются файлы: PDF, DOCX, PPTX, MP4, MP3, ZIP. Макс. размер: 100 МБ" small gray text
- "Мои материалы 3" header + "Все материалы →" link
- Uploaded file list (3 items):
  - PDF icon (red) | "Септики — краткое объяснение.pdf" | tags: "A2" "Грамматика" | "12 мая 2025" | ↓ download | … menu
  - Google Doc icon (blue) | "Speaking prompts A2" | tags: "A2" "Speaking Club" | "7 мая 2025" | ↓ | …
  - Green icon | "Quizlet A0" | tags: "A0" "Лексика" | "2 мая 2025" | ↓ | …
- Info blue banner at bottom: "Загруженные преподавателем материалы сохраняются в личной базе и доступны для повторного использования в любое время."

---

## Page 9 — Отчет после урока (Post-Lesson Report) `/report/:lessonId`
*(Reference: image__10_.png = 88967eb1 file)*

### Page Header
- "Отчет после урока" title
- Subtitle "После завершения урока преподаватель заполняет краткий отчет по студенту"

### Lesson Info Bar (horizontal chips row)
- Студент: Аружан Сейтова | Уровень: A2 | Поток: 67 | Дата: 02 июня 2025 | Время: 19:00 – 20:00 | Формат: Индивидуальный урок

### Two-Column Layout

**MAIN FORM (~75%):**

Form fields (numbered, each with label + helper text):

1. **Посещение** — "Отметьте статус посещения урока"
   - Toggle button group: [✓ Присутствовал] [⏱ Опоздал] [👤 Отсутствовал]
   - Active: filled purple with white text + checkmark

2. **Активность** — "Оцените активность студента на уроке"
   - Scale: 1 | 2 | 3 | 4 (active) | 5
   - Labels: "Низкая активность" (left) ... "Очень высокая активность" (right)
   - Each number is a square button; active = filled purple

3. **Грамматика** — "Оцените понимание и использование грамматики"
   - Scale: 1 | 2 | 3 (active) | 4 | 5
   - Labels: "Слабо" (left) ... "Отлично" (right)

4. **Что получилось хорошо** — "Опишите сильные стороны студента на уроке"
   - Textarea, placeholder: "Например: уверенно говорил на заданную тему, использовал новую лексику..."
   - Character counter: 0/500

5. **Что вызвало трудности** — "Укажите, какие темы или задания были сложными"
   - Textarea, placeholder: "Например: путал времена Past Simple и Past Continuous..."
   - Character counter: 0/500

6. **Домашнее задание** — "Укажите домашнее задание для студента"
   - Text input, placeholder: "Введите задание или прикрепите файл"
   - Counter: 0/300
   - Right: "📎 Прикрепить файл" button (outlined)

7. **Комментарий для куратора** (optional) — "Дополнительная информация (необязательно)"
   - Textarea, placeholder: "Поделитесь важными наблюдениями или рекомендациями для куратора..."
   - Counter: 0/500

**SIDEBAR (~25%):**

Info card:
- Blue info icon
- "Информация" header
- Text: "После отправки отчет будет сохранен в истории студента и станет доступен куратору."
- Illustration: document with checkmark (simple SVG)

Checklist card (below info):
- "Чек-лист отчета" header
- "Перед отправкой убедитесь, что вы заполнили все ключевые поля."
- List items:
  - ✅ Посещение (green filled circle checkmark)
  - ✅ Активность
  - ✅ Грамматика
  - ○ Что получилось хорошо (empty circle)
  - ○ Что вызвало трудности
  - ○ Домашнее задание
- Checklist updates dynamically as user fills fields

### Bottom Action Bar (sticky bottom)
- "💾 Сохранить черновик" (outlined purple button)
- "📤 Отправить отчет" (filled purple button)

---

## Page 10 — Профиль (Profile) `/profile`
*(Reference: image__8_.png)*

### Design note
This page uses a lighter design: white background, yellow and green accent colors for bordered cards.

### Layout
- Teacher photo (round, 64px) + "ФИО преподавателя" bold title (top of content)
- 3-column card grid + full-width salary card at bottom

### Cards:
- **Стаж работы в компании** (yellow border): big number "5" + "лет"
- **Достижения** (green border): list with icons:
  - 🏆 Лучший преподаватель года
  - 🔄 Разработал новый курс A2-B1
  - ☑️ 100+ положительных отзывов
- **Общая информация**: Дата рождения, Образование (МГУ, филологический факультет), Специализация
- **С кем преимущественно работает** (org chart icon): "A0-B1, только группы"
- **Текущая зарплата** (full width): coin icon + "150 000 ₸" bold green

---

## Navigation Flow (from Miro PDF)

```
Панель преподавателя (hub)
├── Материалы (/materials)
├── Профиль (/profile)
├── Расписание/Календарь (/schedule)
│   ├── [Click on date] → Day view
│   └── [Click on event] → Report form (/report/:id)
├── Вопросы студентов (/questions)
├── Список студентов (/students)
│   └── [Click student card] → Карточка студента (/students/:id)
├── Список групп (/groups)
│   └── [Click "Открыть"] → Студенты группы (/groups/:id)
│       └── [Click student row] → Карточка студента (/students/:id)
└── KPI статистика (/kpi)
```

---

## Component Notes

### Shared Components to build:
- `<AppShell>` — sidebar + header wrapper
- `<PageTitle title subtitle>` — consistent page heading
- `<FilterBar>` — reusable dropdown+search+filter row
- `<StatusBadge status>` — colored pill badge (Активен/Новый/В работе/Отвечено)
- `<StudentCard>` — reusable card for students list
- `<GroupCard>` — reusable card for groups list
- `<TipCard>` — rotating sidebar tip with dots
- `<ScaleInput>` — 1–5 rating selector for report form

### Interactions:
- Sidebar nav items: active state on current route (React Router `useMatch`)
- Questions page: clicking a question item selects it and shows in right panel
- Schedule: day/month toggle button group
- Report checklist: dynamically checks off items as fields are filled
- KPI calculator: real-time bonus calculation on input change
- Collapse sidebar: hamburger toggle (sidebar collapses to icon-only mode)

---

## File Structure Suggestion

```
src/
  components/
    layout/
      AppShell.tsx
      Sidebar.tsx
      Header.tsx
    shared/
      StatusBadge.tsx
      FilterBar.tsx
      TipCard.tsx
      ScaleInput.tsx
  pages/
    Schedule.tsx
    StudentsList.tsx
    StudentCard.tsx
    GroupsList.tsx
    GroupDetail.tsx
    Questions.tsx
    KPIStats.tsx
    Materials.tsx
    LessonReport.tsx
    Profile.tsx
  mock/
    students.ts
    groups.ts
    questions.ts
    schedule.ts
    materials.ts
    kpi.ts
  App.tsx
  main.tsx
```

---

## Additional Notes for Jules

1. **Language**: All UI text is in Russian. Keep all labels, placeholders, and tooltips in Russian.
2. **Responsive**: Desktop-first. Minimum width 1280px. No need for mobile breakpoints.
3. **Charts**: Use Recharts for ALL charts. Install: `npm install recharts`
4. **Icons**: Use Lucide React. Install: `npm install lucide-react`
5. **Routing**: Use React Router v6. Install: `npm install react-router-dom`
6. **No backend**: All data comes from mock files. No API calls needed.
7. **Color values**: Use Tailwind's `extend.colors` in `tailwind.config.js` to add custom brand colors listed above.
8. **Sidebar tip card**: Hard-code 3 tips that rotate. Use state to cycle through them.
9. **The notification badge on "Вопросы студентов"**: show `3` as a red circle badge next to the nav item.
10. **Active nav item**: Detect using `useLocation()` and match path prefixes to highlight the correct item.
