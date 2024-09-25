# 16 - Starts with React Native

After self-discovering React Native, learners engage in live coding and follow a developer's method to grasp an unfamiliar technology. They explore the fundamentals of React Native, differences compared to React and Flutter, and available resources for learning.

[React Native - Documentation](https://reactnative.dev/docs/getting-started)

## 1 - Setting up the development environment

We will use Expo Go quickstart guide in order to test our application on our mobile device.

```bash
# Create the prject directory
npx create-expo-app react-native-client

cd react-native-client
npx expo start
```

Next, we can install Typescript following the documentation

```bash
npm install -D @tsconfig/react-native @types/jest @types/react @types/react-test-renderer typescript
```

For testing application on mobile device, don't forget to download Expo Go application on the Google store or Apple AppStore

## 2 - Docker setup

A new directory called `react-native-client`  has been created in  `docker-configuration` directory with the `Dockerfile` inner.

```docker
# We have to use a node docker image in order to run react native app
FROM node:latest
WORKDIR /app/react-native-client

# The package.json file is copied separately to avoid re-installing dependencies (using the cache). 
# It could happen if the source code changes but not the dependencies.
COPY ./react-native-client/package.json ./
RUN npm install

COPY ./react-native-client ./

EXPOSE 8081

CMD ["npx", "expo", "start"]
```

And finaly, packge.json root file has been updated for creating the env file in the `/react-native-client` directory.