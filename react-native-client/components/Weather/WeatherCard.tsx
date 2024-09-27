import { View, Text } from "react-native";

import { Prediction } from "../../graphql/types/graphql";

import WeatherIcon from "./WeatherIcon";

function WeatherCard({ prediction }: { prediction: Prediction }) {
  function formatDate(dateISO: string) {
    const date = new Date(dateISO);
    return date.toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric"
    });
  }

  return (
    <View style={{ alignItems: "center", justifyContent: "center" }}>
      <Text>{formatDate(prediction.date)}</Text>
      <WeatherIcon condition={prediction.condition} size={36} />
      <Text>{prediction.temperature}°C</Text>
    </View>
  );
}

export default WeatherCard;
