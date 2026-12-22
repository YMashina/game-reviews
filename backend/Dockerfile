FROM node:24-bookworm-slim

WORKDIR /app

COPY shared ./shared
COPY backend ./backend

WORKDIR /app/backend

RUN npm ci --include=dev
RUN npx prisma generate --config prisma7.config.ts
RUN npm run build

EXPOSE 3001

CMD ["sh", "-c", "npx prisma migrate deploy --config prisma7.config.ts && node dist/main.js"]