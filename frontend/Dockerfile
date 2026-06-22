# --- Dockerfile для фронтенда (Angular) ---

FROM node:22-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

# Angular dev-сервер слушает порт 4200
EXPOSE 4200

# --host 0.0.0.0 — ОБЯЗАТЕЛЬНО для Docker.
# По умолчанию ng serve слушает только localhost внутри контейнера,
# и снаружи (с твоего компьютера) он был бы недоступен.
# 0.0.0.0 означает "слушай на всех интерфейсах".
CMD ["npm", "run", "start", "--", "--host", "0.0.0.0", "--poll", "2000"]
