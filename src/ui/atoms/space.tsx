import { View, type StyleProp, type ViewStyle } from "react-native";

export function Space({
  vertical = 0,
  horizontal = 0,
  style,
}: {
  vertical?: number;
  horizontal?: number;
  style?: StyleProp<ViewStyle>;
}) {
  return <View style={[{ marginVertical: vertical / 2, marginHorizontal: horizontal / 2 }, style]} />;
}
