import { StyleSheet, Text, View } from "react-native";
import { ApolloClient, InMemoryCache, ApolloProvider } from "@apollo/client";
import Header from "./components/Header";
import CityList from "./components/CityList/apollo-client";

const API_URL: string =
  process.env.EXPO_PUBLIC_API_URL || "http://localhost:4005";

const client = new ApolloClient({
  uri: API_URL,
  cache: new InMemoryCache()
});

export default function App() {
  return (
    <ApolloProvider client={client}>
      <View style={styles.container}>
        <Header />
        <CityList />
      </View>
    </ApolloProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  }
});
