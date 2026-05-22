import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, TextInput, View } from "react-native";

import { COLORS } from "@/constants/colors";

export function SearchBar() {
  return (
    <View style={styles.searchBar}>
      <Ionicons name="search-outline" size={20} color={COLORS.textMuted} />
      <TextInput
        style={styles.input}
        placeholder="Search food, drink, desserts"
        placeholderTextColor={COLORS.textMuted}
      />
      <View style={styles.divider} />
      <Pressable hitSlop={8}>
        <Ionicons name="options-outline" size={20} color={COLORS.orange} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 20,
    marginBottom: 20,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    gap: 10,
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: COLORS.text,
    padding: 0,
  },
  divider: {
    width: 1,
    height: 22,
    backgroundColor: COLORS.border,
  },
});
