import { StyleSheet, Text, View } from "react-native";
import { ApolloClient, InMemoryCache, ApolloProvider } from "@apollo/client";
import { createStackNavigator } from "@react-navigation/stack";

import Header from "./components/Header";
import { NavigationContainer } from "@react-navigation/native";
import HomeScreen from "./screens/HomeScreen";
import CityListScreen from "./screens/CityListScreen";
import CityScreen from "./screens/CityScreen";

const API_URL: string =
  process.env.EXPO_PUBLIC_API_URL || "http://localhost:4005";

const client = new ApolloClient({
  uri: API_URL,
  cache: new InMemoryCache()
});

const Stack = createStackNavigator();

export default function App() {
  return (
    <ApolloProvider client={client}>
      <View style={styles.container}>
        <NavigationContainer>
          <Stack.Navigator>
            <Stack.Screen
              name="Home"
              component={HomeScreen}
              options={{ title: "Page d'accueil" }}
            />
            <Stack.Screen
              name="CityList"
              component={CityListScreen}
              options={{ title: "Liste des villes" }}
            />
            <Stack.Screen
              name="City"
              component={CityScreen}
              options={{ title: "Détails d'une ville" }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </View>
    </ApolloProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  }
});
