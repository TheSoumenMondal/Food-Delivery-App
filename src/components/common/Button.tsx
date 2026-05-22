import {
  Pressable,
  StyleSheet,
  Text,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from "react-native";

import { COLORS } from "@/constants/colors";

type ButtonProps = Omit<PressableProps, "style"> & {
  label: string;
  variant?: "primary" | "dark" | "outline";
  style?: StyleProp<ViewStyle>;
};

export function Button({ label, variant = "primary", style, ...props }: ButtonProps) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.base,
        variant === "primary" && styles.primary,
        variant === "dark" && styles.dark,
        variant === "outline" && styles.outline,
        pressed && styles.pressed,
        style,
      ]}
      {...props}
    >
      <Text
        style={[
          styles.label,
          variant === "outline" && styles.outlineLabel,
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 32,
    alignItems: "center",
  },
  primary: {
    backgroundColor: COLORS.orange,
  },
  dark: {
    backgroundColor: COLORS.dark,
  },
  outline: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  pressed: {
    opacity: 0.85,
  },
  label: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: "600",
  },
  outlineLabel: {
    color: COLORS.text,
  },
});
