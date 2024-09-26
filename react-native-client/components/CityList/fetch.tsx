import { useEffect, useState } from "react";
import { City } from "../../graphql/types/graphql";
import {
  View,
  Text,
  ActivityIndicator,
  ScrollView,
  StyleSheet
} from "react-native";

import CityCard from "../CityCard";

const API_URL: string =
  process.env.EXPO_PUBLIC_API_URL || "http://localhost:4005/";

function CityList() {
  const [cities, setCities] = useState<City[]>([]);
  const [error, setError] = useState<string | null>();
  const [loading, setLoading] = useState<boolean>(false);

  async function getCities(): Promise<City[]> {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        query: `
          query Cities {
            cities {
              id
              name
              coordinates {
                latitude
                longitude
              }
            }
          }
        `
      })
    });
    if (response.ok) {
      const {
        data: { cities }
      } = await response.json();
      return cities;
    } else {
      throw new Error("Erreur lors de la récupération des villes.");
    }
  }

  useEffect(() => {
    setLoading(true);
    getCities()
      .then(setCities)
      .catch(error => {
        setError(error.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (error) {
    return (
      <View>
        <Text>{error}</Text>
      </View>
    );
  }

  if (loading) {
    return <ActivityIndicator size="large" />;
  }

  return (
    <View style={styles.container}>
      <ScrollView>
        {!!cities.length &&
          cities.map((city: City) => (
            <View key={city.id} style={styles.listItem}>
              <CityCard city={city} />
            </View>
          ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 12,
    backgroundColor: "#F4F4F7",
    flex: 1
  },
  listItem: {
    marginVertical: 5
  }
});

export default CityList;
