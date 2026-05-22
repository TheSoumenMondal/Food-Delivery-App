import { Image } from "expo-image";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { COLORS } from "@/constants/colors";

export function PromoBanner() {
  return (
    <View style={styles.banner}>
      <View style={styles.content}>
        <Text style={styles.title}>
          Grab Our Exclusive{"\n"}Food Discounts Now!
        </Text>
        <Pressable style={styles.button}>
          <Text style={styles.buttonText}>Order Now</Text>
        </Pressable>
      </View>
      <View style={styles.imageWrap}>
        <Image
          source="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=400&fit=crop"
          style={styles.burger}
          contentFit="contain"
        />
        <View style={styles.badge}>
          <Text style={styles.badgeLabel}>Discount</Text>
          <Text style={styles.badgeValue}>45%</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: "row",
    marginHorizontal: 20,
    marginBottom: 24,
    backgroundColor: COLORS.orange,
    borderRadius: 20,
    overflow: "hidden",
    minHeight: 150,
    alignItems: "center",
  },
  content: {
    flex: 1,
    padding: 20,
    paddingRight: 0,
  },
  title: {
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.white,
    lineHeight: 22,
    marginBottom: 14,
  },
  button: {
    alignSelf: "flex-start",
    backgroundColor: COLORS.dark,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 12,
  },
  buttonText: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: "600",
  },
  imageWrap: {
    width: 130,
    height: 150,
    alignItems: "center",
    justifyContent: "center",
  },
  burger: {
    width: 120,
    height: 120,
    marginTop: -8,
  },
  badge: {
    position: "absolute",
    top: 18,
    right: 4,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.white,
    alignItems: "center",
    justifyContent: "center",
  },
  badgeLabel: {
    fontSize: 8,
    fontWeight: "600",
    color: COLORS.text,
  },
  badgeValue: {
    fontSize: 13,
    fontWeight: "700",
    color: COLORS.text,
  },
});
