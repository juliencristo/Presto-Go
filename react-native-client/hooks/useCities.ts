import { useState, useEffect } from "react";
import { Alert, Platform, ToastAndroid } from "react-native";
import {
  useLazyQuery,
  useMutation,
  WatchQueryFetchPolicy
} from "@apollo/client";

import { City } from "../graphql/types/graphql";
import { DELETE_CITY, GET_CITIES, GET_CITY } from "../graphql/queries";

export const useCities = () => {
  const [search, setSearch] = useState<string>(String());
  const [getAll, getAllResults] = useLazyQuery<{ cities: City[] }>(GET_CITIES);
  const [getOne, getOneResults] = useLazyQuery<{ city: City }>(GET_CITY);
  const [deleteOne, deleteOneResults] = useMutation(DELETE_CITY);

  const getCity = {
    execute: async (id: number) => {
      await getOne({ variables: { id } });
    },
    results: getOneResults
  };

  const getCities = {
    execute: async (policy: WatchQueryFetchPolicy) => {
      await getAll({
        variables: {
          where: {
            name: {
              contains: search.trim()
            }
          }
        },
        fetchPolicy: policy
      });
    },
    results: getAllResults,
    search,
    setSearch
  };

  const deleteCity = {
    execute: async (id: number) => {
      await deleteOne({ variables: { id } });
      if (Platform.OS === "android") {
        ToastAndroid.show(
          "La ville a correctement été supprimée.",
          ToastAndroid.SHORT
        );
      } else {
        Alert.alert("La ville a correctement été supprimée.");
      }
    },
    results: deleteOneResults
  };

  useEffect(() => {
    if (getCities.results.data) {
      const debounce = setTimeout(async () => {
        await getCities.execute("cache-first");
      }, 500);
      return () => clearTimeout(debounce);
    }
  }, [search]);

  useEffect(() => {
    if (deleteOneResults.data) {
      getCities.execute("network-only");
    }
  }, [deleteOneResults.data]);

  return {
    getCities,
    getCity,
    deleteCity
  };
};
