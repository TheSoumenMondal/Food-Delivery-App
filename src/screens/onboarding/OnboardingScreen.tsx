import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import {
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const backgroundImage = require("../../../assets/images/bgm.png");

export function OnboardingScreen() {
  return (
    <ImageBackground
      source={backgroundImage}
      style={styles.background}
      resizeMode="cover"
    >
      <StatusBar style="light" />
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.content}>
          <View style={styles.heading}>
            <Text style={styles.headingPrimary}>Order</Text>
            <Text style={styles.headingSecondary}>Delicious</Text>
            <Text style={styles.headingSecondary}>
              Every <Text style={styles.headingUnderline}>Day</Text>
            </Text>
          </View>

          <Text style={styles.description}>
            Discover and order from nearby restaurants with diverse cuisines
            for every taste!
          </Text>

          <Pressable
            style={({ pressed }) => [
              styles.button,
              pressed && styles.buttonPressed,
            ]}
            onPress={() => router.replace("/(tabs)/home")}
          >
            <Text style={styles.buttonText}>Get Started</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: "100%",
  },
  safeArea: {
    flex: 1,
    justifyContent: "flex-end",
  },
  content: {
    paddingHorizontal: 28,
    paddingBottom: 40,
  },
  heading: {
    marginBottom: 16,
  },
  headingPrimary: {
    fontSize: 48,
    fontWeight: "700",
    color: "#111",
    letterSpacing: -0.5,
    lineHeight: 52,
  },
  headingSecondary: {
    fontSize: 48,
    fontWeight: "700",
    color: "#B8B8B8",
    letterSpacing: -0.5,
    lineHeight: 52,
  },
  headingUnderline: {
    textDecorationLine: "underline",
    color: "#B8B8B8",
  },
  description: {
    fontSize: 15,
    lineHeight: 22,
    color: "#A0A0A0",
    marginBottom: 28,
    maxWidth: 320,
  },
  button: {
    backgroundColor: "#1C1C1C",
    paddingVertical: 18,
    borderRadius: 32,
    alignItems: "center",
    width: "100%",
  },
  buttonPressed: {
    opacity: 0.85,
  },
  buttonText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "600",
  },
});
