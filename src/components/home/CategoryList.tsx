import { Image } from "expo-image";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text } from "react-native";

import { COLORS } from "@/constants/colors";
import { CATEGORIES } from "@/data/categories";

export function CategoryList() {
  const [activeCategory, setActiveCategory] = useState(CATEGORIES[0].id);

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.list}
    >
      {CATEGORIES.map((item) => {
        const isActive = activeCategory === item.id;
        return (
          <Pressable
            key={item.id}
            style={[styles.card, isActive && styles.cardActive]}
            onPress={() => setActiveCategory(item.id)}
          >
            <Image source={item.image} style={styles.image} contentFit="cover" />
            <Text style={[styles.label, isActive && styles.labelActive]}>
              {item.label}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  list: {
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 24,
  },
  card: {
    width: 72,
    marginRight: 12,
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderRadius: 16,
    backgroundColor: "#F5F5F5",
    borderWidth: 1,
    borderColor: "#EFEFEF",
  },
  cardActive: {
    backgroundColor: COLORS.orange,
    borderColor: COLORS.orange,
  },
  image: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginBottom: 6,
  },
  label: {
    fontSize: 11,
    fontWeight: "600",
    color: "#555",
  },
  labelActive: {
    color: COLORS.white,
  },
});
