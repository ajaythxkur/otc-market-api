# Docker configuration
FROM node:22-alpine

ENV PORT=$PORT

WORKDIR /app

COPY . .

RUN npm install

RUN npm run build

CMD ["npm","start"]

EXPOSE $PORT