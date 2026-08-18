# Shap-yasa

Инструмент, который:

* Находит сайты с проблемами UX/UI.
* Делает редизайн сайта по предоставленной ссылке, HTML-коду или просто короткому описанию.
* Создаёт готовое к отправке демо (например, автоматическую видеозапись экрана, PDF с вашим дизайном или HTML-файл, готовый для отправки по электронной почте).

## Getting started

### Используя Docker

```bash
docker compose up -d --build
```

Затем просто зайдите в контейнер как bash:

```bash
docker compose exec shap-yasa bash
```

И выполняйте команды внутри контейнера.

### Using npx skills

```bash
npx skills@latest add unidoka/shap-yasa
```

### Локально (Linux, MacOS, WSL)

1. Запустите этот установочный скрипт в терминале (в Windows используйте WSL):
```bash
#!/bin/bash

set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
BASHRC="$HOME/.bashrc"

sudo apt update -y
sudo apt install -y curl wget unzip software-properties-common apt-transport-https ca-certificates gnupg

if ! command -v node &> /dev/null; then
    echo "📦 Node.js LTS"
    curl -fsSL https://nodesource.com | sudo -E bash -
    sudo apt install -y nodejs
else
    echo "✅ Node.js: $(node -v)"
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
    echo "📦 Chromium..."
    sudo apt install -y chromium-browser  sudo apt install -y chromium
    CHROME_PATH=$(which chromium-browser  which chromium)
fi

echo "✅ Chrome/Chromium: $CHROME_PATH"

echo "📦 puppeteer-core..."
if ! npm list -g puppeteer-core &> /dev/null; then
    sudo npm install -g puppeteer-core --unsafe-perm=true
else
    echo "✅ puppeteer-core"
fi

echo "📝 $BASHRC..."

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
echo "🎉🎉🎉"
echo "----------------------------------------"
echo "   🟢 Node.js:  $(node -v)"
echo "   🟢 npm:      $(npm -v)"
echo "   🟢 Chrome:   $PUPPETEER_EXECUTABLE_PATH"
echo "   🟢 project:  $SHAP_YASA_DIR"
echo "----------------------------------------"
echo "🚀 Ready"
```

## Использование

### ИИ-чаты

#### 1. Получите весь контекст и содержимое файлов с помощью repomix:
```bash
repomix
```

#### 2. Добавьте этот файл в чат

#### 3. Выберите режим:

  ##### 3.1 Find websites

  Введите `Find websites`, и получите машинно-читаемый отчёт и удобную для человека сводную таблицу.

  ##### 3.2 Redisign

  Введите `Bash mode. Redisign <URL или JSON-отчёт>`, чтобы сделать редизайн конкретного сайта.
  Чтобы сделать его более точным, прикрепите дамп кода сайта с помощью curl:

  ```bash
  curl -s --noproxy "*" <WEBSITE_URL> | tr -d '[:space:]'
  ```

  Это даст вам очищенный от лишних пробелов дамп сайта.
  Затем вы можете добавить свои комментарии о дизайне, который хотите видеть (минимализм, современный и т. д.), как дизайнер.
  ИИ просто выберет Taste Skill для этой задачи и поможет вам сделать его лучше.