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
  const [getAll, getAllQuery] = useLazyQuery<{ cities: City[] }>(GET_CITIES);
  const [getOne, getOneQuery] = useLazyQuery<{ city: City }>(GET_CITY);
  const [deleteOne, deleteOneMutation] = useMutation(DELETE_CITY);

  const getCity = {
    execute: async (id: number) => {
      await getOne({ variables: { id } });
    },
    results: getOneQuery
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
    results: getAllQuery,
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
    results: deleteOneMutation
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
    if (deleteOneMutation.data) {
      getCities.execute("network-only");
    }
  }, [deleteOneMutation.data]);

  return {
    getCities,
    getCity,
    deleteCity
  };
};
