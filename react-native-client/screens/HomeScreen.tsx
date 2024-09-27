import { Button, View } from "react-native";

import Header from "../components/Header";

function HomeScreen({ navigation }: any) {
  return (
    <View style={{ margin: 10 }}>
      <Header />
      <Button
        title="Afficher les villes"
        onPress={() => {
          navigation.replace("CityList");
        }}
      />
    </View>
  );
}

export default HomeScreen;
