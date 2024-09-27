import { useEffect, useMemo } from "react";

import { City } from "../graphql/types/graphql";
import { useCities } from "../hooks/useCities";

import SearchInput from "../components/SearchInput";
import QueryResult from "../wrappers/QueryResult";
import CityList from "../components/City/CityList";

function CityListScreen({ navigation }: any) {
  const { getCities } = useCities();

  const cities = useMemo(
    () => getCities.results.data?.cities,
    [getCities.results.data?.cities]
  );

  useEffect(() => {
    getCities.execute("cache-and-network");
  }, []);

  return (
    <>
      <SearchInput
        value={getCities.search}
        onChangeText={getCities.setSearch}
        onRefresh={async () => await getCities.execute("network-only")}
        placeholder="Rechercher une ville..."
      />
      <QueryResult
        loading={getCities.results.loading}
        error={getCities.results.error}
        data={getCities.results.data}
      >
        <CityList
          cities={cities as City[]}
          viewOne={(city: City) => {
            navigation.navigate("City", { id: city.id });
          }}
        />
      </QueryResult>
    </>
  );
}

export default CityListScreen;
