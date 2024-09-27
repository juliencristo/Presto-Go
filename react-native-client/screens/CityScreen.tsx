import { useWindowDimensions, View } from "react-native";
import { useEffect, useMemo } from "react";

import { City, Restaurant } from "../graphql/types/graphql";
import { useCities } from "../hooks/useCities";

import QueryResult from "../wrappers/QueryResult";
import CityCard from "../components/City/CityCard";
import WeatherCard from "../components/Weather/WeatherCard";
import RestaurantList from "../components/Restaurant/RestaurantList";

function CityScreen({ route }: any) {
  const { id } = route.params;
  const { width } = useWindowDimensions();

  const { getCity } = useCities();

  const city = useMemo(
    () => getCity.results.data?.city,
    [getCity.results.data?.city]
  );

  useEffect(() => {
    getCity.execute(id);
  }, [id]);

  return (
    <QueryResult
      loading={getCity.results.loading}
      error={getCity.results.error}
      data={getCity.results.data}
    >
      <CityCard city={city as City} />
      <View
        style={{
          flex: 1,
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          backgroundColor: "#0AC2A6",
          padding: 10
        }}
      >
        {city?.weather.forecast
          .slice(0, Math.floor(width / 100))
          .map((prediction: any) => (
            <View key={prediction.date}>
              <WeatherCard prediction={prediction} />
            </View>
          ))}
      </View>
      <View
        style={{
          flex: 9
        }}
      >
        <RestaurantList restaurants={city?.restaurants as Restaurant[]} />
      </View>
    </QueryResult>
  );
}

export default CityScreen;
