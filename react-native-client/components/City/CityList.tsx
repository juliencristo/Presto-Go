import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  SafeAreaView
} from "react-native";

import { City } from "../../graphql/types/graphql";
import { useCities } from "../../hooks/useCities";

import CityCard from "./CityCard";

function CityList({
  cities,
  viewOne
}: {
  cities: City[];
  viewOne: (item: City) => void;
}) {
  const { deleteCity } = useCities();

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        style={{ height: 0  }}
        data={cities}
        renderItem={({ item }: { item: City }) => (
          <View style={{ flexDirection: "row" }}>
            <Pressable
              style={{ flex: 9 }}
              onPress={() => {
                viewOne(item);
              }}
            >
              <CityCard city={item} />
            </Pressable>
            {!item?.restaurants?.length && (
              <Pressable
                onPress={() => deleteCity.execute(item.id)}
                style={{
                  flex: 1,
                  justifyContent: "center",
                  alignItems: "center"
                }}
              >
                <Text>❌</Text>
              </Pressable>
            )}
          </View>
        )}
        keyExtractor={(item: City) => String(item.id)}
        contentContainerStyle={{ gap: 5, padding: 15 }}
        ListHeaderComponent={<Text style={styles.title}>Liste des villes</Text>}
        ListEmptyComponent={
          <Text style={styles.message}>Aucune ville n'a été trouvée~</Text>
        }
        stickyHeaderIndices={[0]}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 12,
    backgroundColor: "#F4F4F7",
    flex: 1
  },
  input: {
    borderColor: "#000",
    borderWidth: 2,
    padding: 10,
    marginHorizontal: 10,
    marginVertical: 10
  },
  pressable: {
    alignItems: "center"
  },
  refresh: {
    fontSize: 20
  },
  title: {
    fontSize: 20,
    fontWeight: 700,
    padding: 15,
    backgroundColor: "#F4F4F7"
  },
  message: {
    fontSize: 16,
    fontStyle: "italic",
    padding: 15,
    backgroundColor: "#F4F4F7"
  }
});

export default CityList;
