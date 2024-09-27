import React from "react";
import {  FlatList, Text, SafeAreaView } from "react-native";

import { Restaurant } from "../../graphql/types/graphql";

import RestaurantCard from "./RestaurantCard";

function RestaurantList({ restaurants }: { restaurants: Restaurant[] }) {
  return (
    <SafeAreaView>
      <FlatList
        data={restaurants}
        renderItem={({ item }: { item: Restaurant }) => (
          <RestaurantCard restaurant={item} />
        )}
        keyExtractor={(item: Restaurant, index: number) =>
          `${item.name}-${index}`
        }
        contentContainerStyle={{ gap: 5, padding: 15 }}
        ListHeaderComponent={
          <Text
            style={{
              fontSize: 20,
              fontWeight: "700",
              padding: 15,
              backgroundColor: "F4F4F7"
            }}
          >
            Liste des restaurants
          </Text>
        }
        ListEmptyComponent={
          <Text
            style={{
              fontSize: 16,
              fontStyle: "italic",
              padding: 15,
              backgroundColor: "#F4F4F7"
            }}
          >
            Aucun restaurant n'a été trouvé~
          </Text>
        }
        stickyHeaderIndices={[0]}
      />
    </SafeAreaView>
  );
}

export default RestaurantList;
