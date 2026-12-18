# Val16 — портфолио (GitHub Pages)

Статический сайт без сборщиков: `index.html`, `style.css`, `script.js`, `assets/`.

## Как редактировать
Все тексты (RU/EN), меню, навыки, проекты, контакты и настройки частиц — в объекте
`SITE_CONFIG` в самом начале `script.js`. У каждого поля есть комментарий.

## Структура
```
index.html
style.css
script.js
assets/
  logo-animated.svg   — анимированный логотип (исправлен: прозрачный фон, чёрные буквы, анимация)
  logo-static.webp    — текстовый логотип Val16
  mountains.webp      — горы
  mascot.webp         — сноубордист
  logo-full.webp/.jpeg— полная композиция (jpeg — для превью ссылок)
  favicon.png
  fonts/              — Unbounded + JetBrains Mono (локально, без CDN)
```
Исходники (`animated.svg`, `Горы.png`, `маскот.png`, `статик.png`, `фул лого.jpeg`) сайтом не используются —
их можно не загружать в репозиторий.

## Деплой
1. Загрузите файлы в репозиторий GitHub (в корень).
2. Settings → Pages → Source: *Deploy from a branch* → `main` / `(root)`.
3. Через минуту сайт будет доступен по адресу `https://<ник>.github.io/<репозиторий>/`.

Локальный просмотр: `python -m http.server` в папке и открыть http://localhost:8000
(или просто открыть `index.html` двойным кликом).
