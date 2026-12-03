# Sakura Wedding Invitation v2 — fullscreen

## Что изменилось
- Пять полноэкранных экранов вместо длинной страницы.
- Переходы анимированы; управление стрелками, точками, клавиатурой и свайпом.
- Цветок программы интерактивный: лепестки меняют описание события.
- RSVP показывает меню и предпочтения только если гость подтвердил присутствие.
- Выбор «Другое» раскрывает отдельное поле для блюда.
- Данные записываются в SQL PostgreSQL через Supabase.

## Публикация на GitHub Pages
Загрузите в корень репозитория `index.html`, `styles.css`, `script.js`, `config.js`. В Settings → Pages выберите Deploy from a branch → main → /(root).

## Подключение SQL (Supabase)
1. Создайте проект на https://supabase.com/
2. В Supabase откройте SQL Editor → New query.
3. Вставьте весь текст из `schema.sql` и нажмите Run.
4. В настройках проекта найдите Project URL и anon/public key.
5. Откройте `config.js`, вставьте их вместо `YOUR_SUPABASE_PROJECT_URL` и `YOUR_SUPABASE_ANON_PUBLIC_KEY`.
6. Загрузите обновлённый `config.js` в корень GitHub-репозитория.

В сайт можно вставлять только публичный anon key. Никогда не используйте service_role/secret key. RLS-политика позволяет гостям только добавлять ответы; публичное чтение таблицы запрещено. Смотреть ответы можно в Supabase → Table Editor → wedding_rsvps.

## Столбцы базы
`full_name` — ФИО; `attendance` — приедет или нет; `preferred_dish` — выбранное японское блюдо; `other_dish` — свой вариант; `dietary_notes` — аллергии/ограничения; `created_at` — дата ответа.

## Замена изображений
Найдите элементы с `data-label` и классами `main-photo`, `story-a`, `story-b`, `petal-pic`, `place-photo`. Можно заменить их содержимое на `<img src="images/имя-файла.jpg" alt="">`, сохранив соответствующий класс и добавив `object-fit:cover;width:100%;height:100%`.

## Плейсхолдеры
Замените текст в квадратных скобках: имена, дату, город, время, адрес, ссылку на карту и срок RSVP.
