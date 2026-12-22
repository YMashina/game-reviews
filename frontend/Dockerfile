FROM node:24-bookworm-slim

WORKDIR /app

COPY shared ./shared
COPY frontend ./frontend

WORKDIR /app/frontend

ARG API_ORIGIN
ENV API_ORIGIN=$API_ORIGIN

RUN npm ci --include=dev
RUN npm run build

EXPOSE 3000

CMD ["npm", "run", "start"]