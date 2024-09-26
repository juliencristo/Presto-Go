import React from "react";
import { View, Text, Pressable, Linking, StyleSheet } from "react-native";
import { City } from "../graphql/types/graphql";

const CityCard: React.FC<{ city: City }> = ({ city }) => {
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <View style={styles.logo}>
          <Text style={styles.letter}>{city.name.charAt(0)}</Text>
        </View>
        <View style={styles.details}>
          <Text style={styles.title}>{city.name}</Text>
          <Pressable
            style={styles.button}
            onPress={async () => {
              await Linking.openURL(
                `https://www.google.fr/maps/place/${city.coordinates.latitude},${city.coordinates.longitude}`
              );
            }}
          >
            <Text>Afficher sur la carte</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFF",
    borderColor: "#DEDEDE",
    borderWidth: 1,
    padding: 16,
    borderRadius: 12,
    flex: 1,
    justifyContent: "center"
  },
  row: {
    flex: 1,
    flexDirection: "row",
    gap: 20
  },
  logo: {
    width: 60,
    height: 60,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#0AC2A6",
    borderRadius: 50
  },
  letter: {
    fontSize: 30,
    color: "#FFF"
  },
  details: {
    gap: 6
  },
  title: {
    fontSize: 22
  },
  button: {
    borderRadius: 6,
    backgroundColor: "#9CC1E5",
    padding: 8,
    alignSelf: "flex-start"
  }
});

export default CityCard;
