import { Pressable, StyleSheet } from "react-native";
import { colors } from "../../theme";
import { Text } from "./text";

export function Button({
  label,
  onPress,
  variant = "primary",
  disabled,
}: {
  label: string;
  onPress: () => void;
  variant?: "primary" | "secondary" | "link";
  disabled?: boolean;
}) {
  if (variant === "link") {
    return (
      <Pressable onPress={onPress} hitSlop={8}>
        <Text size="sm" style={styles.link}>
          {label}
        </Text>
      </Pressable>
    );
  }
  const secondary = variant === "secondary";
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.btn,
        secondary && styles.btnSecondary,
        disabled && styles.btnDisabled,
        pressed && !disabled && { opacity: 0.8 },
      ]}
    >
      <Text size="md" weight="bold" color={secondary ? "text" : "background"} style={styles.btnText}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    height: 44,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: colors.text,
    backgroundColor: colors.text,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  btnSecondary: { backgroundColor: "transparent" },
  btnDisabled: { backgroundColor: colors.disabled, borderColor: colors.disabled },
  btnText: { textAlign: "center" },
  link: { textDecorationLine: "underline" },
});
