import { StyleSheet, View, type ViewProps } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { COLORS } from "@/constants/colors";

type ScreenContainerProps = ViewProps & {
  edges?: ("top" | "bottom" | "left" | "right")[];
};

export function ScreenContainer({
  children,
  style,
  edges = ["top", "bottom"],
  ...props
}: ScreenContainerProps) {
  return (
    <SafeAreaView style={[styles.safe, style]} edges={edges} {...props}>
      <View style={styles.inner}>{children}</View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  inner: {
    flex: 1,
  },
});
