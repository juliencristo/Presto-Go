import React from "react";
import { View, Text } from "react-native";

import { Cuisine, Restaurant } from "../../graphql/types/graphql";

function RestaurantCard({ restaurant }: { restaurant: Restaurant }) {
  return (
    <View
      style={{
        borderColor: "#000",
        borderWidth: 2,
        borderRadius: 10,
        padding: 10,
        gap: 10
      }}
    >
      <View>
        <Text style={{ textTransform: "uppercase" }}>{restaurant.name}</Text>
      </View>
      <View style={{ gap: 5 }}>
        <Text>{restaurant.description}</Text>
        <View style={{ flexDirection: "row", gap: 5 }}>
          {restaurant?.cuisines?.map((cuisine: Cuisine) => (
            <Text
              key={cuisine.id}
              style={{ backgroundColor: "#0AC2A6", padding: 5 }}
            >
              {cuisine.label}
            </Text>
          ))}
        </View>
      </View>
    </View>
  );
}

export default RestaurantCard;
