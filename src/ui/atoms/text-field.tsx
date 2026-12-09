import { StyleSheet, TextInput, type TextInputProps } from "react-native";
import { colors, font } from "../../theme";
import { Space } from "./space";
import { Stack } from "./stack";
import { Text } from "./text";

export function TextField({ label, hint, style, ...rest }: TextInputProps & { label: string; hint?: string }) {
  return (
    <Stack>
      <Text size="sm">{label}</Text>
      <Space vertical={4} />
      <TextInput style={[styles.input, style]} placeholderTextColor={colors.textMuted} {...rest} />
      {hint ? (
        <>
          <Space vertical={4} />
          <Text size="sm" color="textMuted">
            {hint}
          </Text>
        </>
      ) : null}
    </Stack>
  );
}

const styles = StyleSheet.create({
  input: {
    height: 44,
    borderWidth: 1,
    borderColor: colors.textMuted,
    borderRadius: 4,
    paddingHorizontal: 12,
    color: colors.text,
    backgroundColor: colors.background,
    fontFamily: font.regular,
    fontSize: 16,
  },
});
