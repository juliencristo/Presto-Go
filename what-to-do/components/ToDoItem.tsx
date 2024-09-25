import { Pressable, View, Text, StyleSheet } from "react-native";
import { ToDo } from "../App";

type ToDoItemProps = {
  toDo: ToDo;
  removeToDo: (toDo: ToDo) => void;
};

const ToDoItem: React.FC<ToDoItemProps> = ({ toDo, removeToDo }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{toDo.text}</Text>
      <Pressable style={styles.pressable} onPress={() => { removeToDo(toDo); }}>
        <Text style={styles.label}>❌</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    borderRadius: 5,
    backgroundColor: "#FFF",
    borderColor: "#000",
    borderWidth: 2,
    gap: 5
  },
  text: {
    flex: 7,
    color: "#000"
  },
  pressable: {
    flex: 1,
    padding: 25,
    borderRadius: 5,
    backgroundColor: "#000",
    borderColor: "#FFF",
    borderWidth: 2
  },
  label: {
    color: "#FFF",
    textAlign: "center"
  }
});

export default ToDoItem;
