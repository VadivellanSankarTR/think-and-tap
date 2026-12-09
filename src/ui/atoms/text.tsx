import { Text as RNText, type TextProps } from "react-native";
import { colors, font } from "../../theme";

const SIZES = { sm: 14, md: 16, lg: 18, xl: 22, "2xl": 26, "3xl": 32, "4xl": 48, "5xl": 64 } as const;

export type TextSize = keyof typeof SIZES;
export type TextWeight = keyof typeof font;
export type TextColor = keyof typeof colors;

export function Text({
  size = "lg",
  weight = "regular",
  color = "text",
  style,
  ...rest
}: TextProps & { size?: TextSize; weight?: TextWeight; color?: TextColor }) {
  const fontSize = SIZES[size];
  return (
    <RNText
      style={[
        { fontFamily: font[weight], fontSize, lineHeight: Math.round(fontSize * 1.25), color: colors[color] },
        style,
      ]}
      {...rest}
    />
  );
}
