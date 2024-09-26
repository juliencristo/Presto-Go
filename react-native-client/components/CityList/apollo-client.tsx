import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  Pressable
} from "react-native";
import { useEffect, useState } from "react";
import { useLazyQuery, WatchQueryFetchPolicy } from "@apollo/client";

import QueryResult from "../../wrappers/QueryResult";
import CityCard from "../CityCard";

import { City } from "../../graphql/types/graphql";
import { GET_CITIES } from "../../graphql/queries";

function CityList() {
  const [search, setSearch] = useState<string>(String());
  const [query, { error, data, loading }] = useLazyQuery<{
    cities: City[];
  }>(GET_CITIES);

  async function getCities(policy: WatchQueryFetchPolicy) {
    await query({
      variables: {
        where: {
          name: {
            contains: search.trim()
          }
        }
      },
      fetchPolicy: policy
    });
  }

  useEffect(() => {
    const debounce = setTimeout(async () => {
      await getCities("cache-first");
    }, 500);
    return () => clearTimeout(debounce);
  }, [search]);

  return (
    <View style={styles.container}>
      <TextInput style={styles.input} onChangeText={setSearch} value={search} />
      <Pressable
        style={styles.pressable}
        onPress={async () => {
          await getCities("network-only");
        }}
      >
        <Text style={styles.refresh}>🔄</Text>
      </Pressable>
      <QueryResult loading={loading} error={error} data={data}>
        <FlatList
          data={data ? data.cities : []}
          renderItem={({ item }: { item: City }) => <CityCard city={item} />}
          keyExtractor={(item: City) => String(item.id)}
          contentContainerStyle={{ gap: 5, padding: 15 }}
          ListHeaderComponent={
            <Text style={styles.title}>Liste des villes</Text>
          }
          ListEmptyComponent={
            <Text style={styles.message}>Aucune ville n'a été trouvée~</Text>
          }
          stickyHeaderIndices={[0]}
          onRefresh={async () => {
            await getCities("network-only");
          }}
          refreshing={true}
        />
      </QueryResult>
    </View>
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
