FROM node:lts-alpine

WORKDIR /app/react-native-client

COPY ./react-native-client/package.json ./

RUN npm install

COPY ./react-native-client ./

EXPOSE 8081

CMD ["npx", "expo", "start"]