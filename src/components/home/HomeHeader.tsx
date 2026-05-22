import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { COLORS } from "@/constants/colors";

export function HomeHeader() {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>
        Order Your{"\n"}Favorite Fast Food!
      </Text>
      <Pressable style={styles.notificationButton}>
        <Ionicons name="notifications-outline" size={22} color={COLORS.orange} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 8,
    marginBottom: 20,
  },
  title: {
    flex: 1,
    fontSize: 28,
    fontWeight: "700",
    color: COLORS.text,
    lineHeight: 34,
    paddingRight: 12,
  },
  notificationButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.white,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
});
