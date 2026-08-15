FROM node:latest

RUN apt-get update && apt-get install -y \
    chromium \
    libnss3 \
    libatk-bridge2.0-0 \
    libdrm2 \
    libxkbcommon0 \
    libgbm1 \
    libasound2 \
    && rm -rf /var/lib/apt/lists/*

ENV PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium \
    SHAP_YASA_DIR=/app \
    PROJECT_DIR=/app

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

CMD ["/bin/bash"]