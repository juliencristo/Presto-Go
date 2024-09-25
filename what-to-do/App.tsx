import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { FlatList, Platform, SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";
import ToDoInput from "./components/ToDoInput";
import ToDoItem from "./components/ToDoItem";

export type ToDo = {
  text: string;
  id: string;
};

export default function App() {
  const [toDos, setToDos] = useState<ToDo[]>(Array.from({ length: 5 }).map(element => {
    return {
      text: "To-do: " + String(Math.random()),
      id: `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`
    }
  }));

  return (
    <View style={styles.container}>
      <View style={styles.input}>
        <ToDoInput
          appendToDo={(toDo: ToDo) => {
            setToDos(previous => [toDo, ...previous ]);
          }}
        />
      </View>
      <SafeAreaView style={styles.list}>
        <FlatList 
          data={toDos} 
          renderItem={({ item }) => 
            <ToDoItem 
              toDo={item} 
              removeToDo={(toDo: ToDo) => {
                setToDos(previous => previous.filter(({ id })=> toDo.id !== id))
              }} />}
          keyExtractor={item => item.id}
          contentContainerStyle={{ gap: 10 }}
          showsHorizontalScrollIndicator={false}
        />
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF",
    alignItems: "flex-start",
    justifyContent: "flex-start",
    padding: 25,
    gap: 20
  },
  input: {
    flex: 2,
    width: "100%",
    justifyContent: "center"
  },
  list: {
    width: "100%",
    flex: 13,
  }
});
