FROM node:20-alpine

WORKDIR /usr/src/app

RUN apk add --no-cache tzdata
ENV TZ=America/Sao_Paulo

COPY package.json ./
COPY server.js ./

EXPOSE 3000

CMD ["npm", "start"]