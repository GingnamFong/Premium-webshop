FROM node:20-alpine

WORKDIR /

COPY . .

RUN npm install

EXPOSE 8080

CMD ["node", "src/api/temp/index.js"]
