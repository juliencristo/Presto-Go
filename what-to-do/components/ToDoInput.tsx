import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { ToDo } from "../App";
import { useState } from "react";

type ToDoInputProps = {
  appendToDo: (toDo: ToDo) => void;
};

const ToDoInput: React.FC<ToDoInputProps> = ({ appendToDo }) => {
  const [toDo, setToDo] = useState<string>("");
  const [isClicked, setIsClicked] = useState<boolean>(false);

  function addToDo() {
    if (toDo.trim()) {
      const newToDo: ToDo = {
        text: toDo.trim(),
        id: `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`
      };
      appendToDo(newToDo);
      // Resetting the toDo:
      setToDo("");
      // Changing the "isClicked" state and back~
      setIsClicked(previous => !previous);
      setTimeout(() => {
        setIsClicked(previous => !previous);
      }, 500);
    }
  }

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="What do I have to do?"
        placeholderTextColor={"#999"}
        value={toDo}
        onChangeText={setToDo}
      />
      <Pressable style={$styles(isClicked).pressable} onPress={addToDo}>
        <Text style={$styles(isClicked).label}>
          {isClicked ? "To-do added!" : "Add [+]"}
        </Text>
      </Pressable>
    </View>
  );
};

const $styles = (isClicked: boolean = false) =>
  StyleSheet.create({
    container: {
      flexDirection: "row",
      backgroundColor: "#FFF",
      justifyContent: "space-around",
      alignItems: "center",
      gap: 5
    },
    input: {
      flex: 1,
      padding: 25,
      borderRadius: 5,
      backgroundColor: "#000",
      color: "#FFF"
    },
    pressable: {
      width: 100,
      padding: 25,
      borderRadius: 5,
      backgroundColor: isClicked ? "#FFF" : "#000",
      borderColor: isClicked ? "#000" : "#FFF",
      borderWidth: 2
    },
    label: {
      color: isClicked ? "#000" : "#FFF",
      textAlign: "center"
    }
  });

const styles = $styles();

export default ToDoInput;
