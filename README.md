# Shap-yasa

Tool that:

* Find websites with UX/UI problems.
* Redisign website by provided link, html code or just short description/
* Make ready-to-send demo (e.g. auto screencast, .pdf with your design or email-ready .html)

## Getting started

### Using Docker

```bash
docker compose up -d --build
```

Then just run container as bash:

```bash
docker compose exec shap-yasa bash
```

And execute commands inside container.

### Using npx skills

```bash
npx skills@latest add unidoka/shap-yasa
```

### Using local environment (Linux, MacOS, WSL)

1. Run this setup script in terminal (use WSL on Windows):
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

## Usage

### Chat AI's

#### 1. Get all context and files content using repomix:
```bash
repomix
```

#### 2. Add this file into chat

#### 3. Choose mode:

  ##### 3.1 Find websites

  Type `Find websites` and machine readable report and human readable summary table.

  ##### 3.2 Redisign

  Type `Bash mode. Redisign <URL or JSON report>` to redisign specific website. 
  To make it more accurate attach website code dump using curl:

  ```bash
  curl -s --noproxy "*" <WEBSITE_URL> | tr -d '[:space:]'
  ```

  This will give you stripped dump of website. 
  Then you can add your comments about design you want to see (minimalist, modern, etc.) as designer.
  AI just choose Taste Skill for this task and helps you to make it better.