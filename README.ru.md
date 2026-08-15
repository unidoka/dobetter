# Shap-yasa

Инструмент, который:

* Находит сайты с проблемами.
* Клонирует сайт по предоставленной ссылке.
* Создает готовый к использованию .html-файл с предложением по сайту.

## Get started

### Используя Docker

```bash
docker compose up -d --build
```

Затем просто запустите контейнер в режиме bash:

```bash
docker compose exec shap-yasa bash
cd workspace
```

И выполняйте команды внутри контейнера.

### Используя npx skills

```bash
npx skills@latest add unidoka/shap-yasa
```

### Используя локальное окружение (Linux, MacOS, WSL)

1. Запустите этот скрипт настройки в терминале (используйте WSL в Windows):
```bash
#!/bin/bash

set -euo pipefail

echo "🚀 Запуск автоматической настройки окружения (Plug-and-Play)..."

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
BASHRC="$HOME/.bashrc"

echo "📂 Директория проекта определена как: $PROJECT_DIR"

echo "🔄 Обновление списков пакетов и установка зависимостей..."
sudo apt update -y
sudo apt install -y curl wget unzip software-properties-common apt-transport-https ca-certificates gnupg

if ! command -v node &> /dev/null; then
    echo "📦 Установка Node.js LTS из NodeSource..."
    curl -fsSL https://nodesource.com | sudo -E bash -
    sudo apt install -y nodejs
else
    echo "✅ Node.js уже установлен: $(node -v)"
fi

CHROME_PATH=""
if command -v chromium-browser &> /dev/null; then
    CHROME_PATH=$(which chromium-browser)
elif command -v chromium &> /dev/null; then
    CHROME_PATH=$(which chromium)
elif command -v google-chrome &> /dev/null; then
    CHROME_PATH=$(which google-chrome)
fi

if [ -z "$CHROME_PATH" ]; then
    echo "📦 Браузер не найден. Установка Chromium..."
    sudo apt install -y chromium-browser  sudo apt install -y chromium
    CHROME_PATH=$(which chromium-browser  which chromium)
fi

echo "✅ Chrome/Chromium найден по адресу: $CHROME_PATH"

echo "📦 Проверка и глобальная установка puppeteer-core..."
if ! npm list -g puppeteer-core &> /dev/null; then
    sudo npm install -g puppeteer-core --unsafe-perm=true
else
    echo "✅ puppeteer-core уже установлен глобально."
fi

echo "📝 Настройка переменных окружения в $BASHRC..."

START_MARKER="# === SHAP-YASA CONFIG START ==="
END_MARKER="# === SHAP-YASA CONFIG END ==="

if grep -q "$START_MARKER" "$BASHRC"; then
    sed -i "/$START_MARKER/,/$END_MARKER/d" "$BASHRC"
fi

cat << EOF >> "$BASHRC"
$START_MARKER
export PUPPETEER_EXECUTABLE_PATH="$CHROME_PATH"
export SHAP_YASA_DIR="$PROJECT_DIR"
export PATH="\$PATH:\$SHAP_YASA_DIR"
$END_MARKER
EOF

export PUPPETEER_EXECUTABLE_PATH="$CHROME_PATH"
export SHAP_YASA_DIR="$PROJECT_DIR"
export PATH="$PATH:$SHAP_YASA_DIR"

echo ""
echo "🎉 Настройка успешно завершена!"
echo "----------------------------------------"
echo "   🟢 Node.js: $(node -v)"
echo "   🟢 npm:     $(npm -v)"
echo "   🟢 Chrome:  $PUPPETEER_EXECUTABLE_PATH"
echo "   🟢 Проект:  $SHAP_YASA_DIR"
echo "----------------------------------------"
echo "🚀 Все переменные уже активны в этом терминале!"
echo "Вы можете сразу запускать ваши глобальные скрипты."
```

## Использование

### ИИ-чаты

1. Получите весь контекст и содержимое файлов с помощью repomix:
```bash
repomix .
```
2. Добавьте полученный файл в чат.
3. Введите:
  - `Find websites` — чтобы найти сайты.
  - `Bash mode. Clone URL or JSON report` — чтобы выполнить редизайн конкретного сайта.