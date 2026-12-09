import { View, type ViewProps, type ViewStyle } from "react-native";

export function Stack({
  direction = "column",
  gap = 0,
  justify,
  align,
  wrap = false,
  flex,
  style,
  children,
  ...rest
}: ViewProps & {
  direction?: "row" | "column";
  gap?: number;
  justify?: ViewStyle["justifyContent"];
  align?: ViewStyle["alignItems"];
  wrap?: boolean;
  flex?: number;
}) {
  return (
    <View
      style={[
        {
          flexDirection: direction,
          gap,
          justifyContent: justify,
          alignItems: align,
          flexWrap: wrap ? "wrap" : undefined,
          flex,
        },
        style,
      ]}
      {...rest}
    >
      {children}
    </View>
  );
}
