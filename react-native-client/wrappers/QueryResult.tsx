import React from "react";
import { ActivityIndicator, Text, View } from "react-native";
import { ApolloError } from "@apollo/client";

type QueryResultProps = {
  loading: boolean;
  error?: ApolloError;
  data: any;
  children: React.ReactNode;
};

const QueryResult: React.FC<QueryResultProps> = ({
  loading,
  error,
  data,
  children
}) => {
  if (error) {
    return (
      <View>
        <Text>{error.message}</Text>
      </View>
    );
  }

  if (loading) {
    return <ActivityIndicator size="large" />;
  }

  return data && children;
};

export default QueryResult;
