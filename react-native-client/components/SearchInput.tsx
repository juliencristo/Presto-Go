import { Pressable, StyleSheet, Text, TextInput } from "react-native";

function SearchInput({
  value,
  onChangeText,
  onRefresh,
  placeholder
}: {
  value: string;
  onChangeText: (text: string) => void;
  onRefresh: () => void;
  placeholder: string;
}) {
  return (
    <>
      <TextInput
        style={styles.input}
        onChangeText={onChangeText}
        value={value}
        placeholder={placeholder}
      />
      <Pressable style={styles.pressable} onPress={onRefresh}>
        <Text style={styles.refresh}>🔄</Text>
      </Pressable>
    </>
  );
}

const styles = StyleSheet.create({
  input: {
    borderColor: "#000",
    borderWidth: 2,
    padding: 10,
    margin: 10
  },
  pressable: {
    alignItems: "center"
  },
  refresh: {
    fontSize: 20
  }
});

export default SearchInput;
